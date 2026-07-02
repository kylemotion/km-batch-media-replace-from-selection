/**
 * @description An After Effects script that will allow you to batch replace media into precomps with media replacement essential properties enabled
 * @name km-batch-media-replace-from-selection
 * @version 1.1.0
 * 
 * @license This script is provided "as is," without warranty of any kind, expressed or implied. In
 * no event shall the author be held liable for any damages arising in any way from the use of this
 * script.
 * 
 */

(function() {
    //@include "./library/km_helperFunctions.jsx";
    //@include "./library/km_scriptUI_functions.jsx";
    //@include "./library/km_utilityFunctions.jsx";
    //@include "./library/km_textAnimators.jsx";
    //@include "./library/km_systemFunctions.jsx";

    try {
        app.beginUndoGroup("batch replace media replacement from selected layers and AV items");

        var km = kmFunction;
        var kmScript = kmScriptUI;
        var kmUtils = kmUtilityFunctions;
        var kmTextAnims = KMTextAnimatorsLib;
        var kmSystems = kmSystemsLib;

        var proj = km.getProj();
        var activeComp = km.getActiveComp(proj);
        if(!activeComp) return
        var selLayers = km.getSelectedLayers(activeComp);
        if(!selLayers) return
 
        var mediaReplaceProps = getMediaReplacementProps(selLayers);
        if(!mediaReplaceProps) return
        var avItems = getAVItems();
        if(!avItems) return

        batchReplaceMedia(mediaReplaceProps, avItems)


    } catch (error) {
        handleError(error);
    } finally {
        app.endUndoGroup();
    }

    function getProj() {
        var proj = app.project;
        if (!proj) {
            alert("Whoops!\rYou don't currently have a project open. Open a project or create a new one and try again.");
            return null;
        }
        return proj;
    }

   /*  function getSelectedPrecompLayers(selLayers) {
        var precompLayers = [];

        var found = false;
        for (var i = 0; i < selLayers.length; i++) {
            var layer = selLayers[i];
            if (layer.source instanceof CompItem) {
                found = true;
                precompLayers.push(layer);
            }
        }

        if (!found) {
            alert("Whoops!\rYou don't have any precomps selected. Select at least 1 precomp layer and try again.");
            return null;
        }

        return precompLayers;
    } */

    function handleError(error) {
        alert("An error occurred on line: " + error.line + "\nError message: " + error.message);
    }

    function getMediaReplacementProps(selLayers){
      var props = [];
      var foundPrecomps = false;
      for(var i = 0; i< selLayers.length; i++){
        var layer = selLayers[i];
        if(layer.source instanceof CompItem){
          foundPrecomps = true;
          var layerOverrides = layer.property("ADBE Layer Overrides");
          if(layerOverrides.numProperties > 0){
            checkProperties(layerOverrides, props);
            // continue
          }
        }
      }

      if(!foundPrecomps){
        alert('Whoops!\rNone of your selected layers are precomps. Select atleast 1 precomp and try again.');
        return;
      }

      if(props.length === 0){
        alert("Whoops!\rNone of the properties on the selected precomps have media replacement essential properties enabled. Enable them in the source comp and try again.");
        return;
      }

      return props;
    }


    function checkProperties(propertyGroup, props){
      for(var b = 1; b<=propertyGroup.numProperties; b++){
        var essentialProps = propertyGroup.property(b);
        if(essentialProps.canSetAlternateSource){
          props.push(essentialProps);
          return true;
        } else if(essentialProps.numProperties > 0){
          if(checkProperties(essentialProps, props)){
            return true;
          }
        }
        }
        return false;
      }
    

    function getAVItems(){
      var proj = getProj();
      if (!proj) return;
      var items = proj.selection;
      if(items.length === 0){
        alert("Whoops! You don't have any items selected in the project panel. Select atleast 1 item and try again.");
        return
      }

      var selAVItems = [];
      var found = false;
      for(var i = 0; i< items.length; i++){
        var item = items[i];
        if(item instanceof FootageItem){
          found = true;
          selAVItems.push(item);
        }
      }

      if(!found){
        alert("Whoops! None of the selected items are footage items. Select atleast 1 footage item and try again.");
        return
      }

      return selAVItems

    }

    
    function batchReplaceMedia(props, newItems){
      if(!props || !newItems) return;

      var replaceCount = Math.min(props.length, newItems.length);

      for(var i = 0; i<replaceCount; i++){
        var prop = props[i];
        prop.setAlternateSource(newItems[i]);
      }

      var msg = 'Finished replacing ' + replaceCount + ' item';
      if(replaceCount !== 1) msg += 's'

      if(props.length > newItems.length){
        msg +=
          '\r\r' + (props.length-newItems.length) + ' media replacement properties were left unchanged because there weren\'t enough selected footage items.'
      } else if(newItems.length > props.length){
        msg += 
          '\r\r' + (newItems.length - props.length) + ' selected footage items were not used because there weren\'t enough precomps with media replacement properties.'

      }

      alert(msg)

      return
    }



}());
