/**
 * Kyle Harter function library
 * @module km-helper-functions
 * @author kylenmotion@gmail.com
 * @returns {object} returns exported modules to be used in other jsx files
 */

var kmFunction = (function () {
  /**
   * gets current project
   * @function getProj
   * @returns {object} current project
   */
  function getProj() {
    var proj = app.project;
    if (!proj) {
      alert(
        "Whoops!\rYou don't have any projects open. Open a current project or create a new project and try again.",
      );
      return;
    }

    return proj;
  }

  /**
   * gets the active comp
   * @function getActiveComp
   * @param {Project} proj - the current AE project
   * @returns {CompItem} active composition object in ae project
   */

  function getActiveComp(proj) {
    var activeComp = proj.activeItem;

    if (!(activeComp && activeComp instanceof CompItem)) {
      alert(
        "Whoops!\rYou don't have an comp item active. Open a comp item or select a comp item from the project panel and try again.",
      );
      return;
    }

    return activeComp;
  }

  /** gets selected comps as well as their names and unique ids in the project panel
   * @function getSelectedComps
   * @param {Project} proj - the current AE project
   * @returns {object} an object that stores arrays of selected comp objects, names, and ids
   */

  function getSelectedComps(proj) {
    var comps = [];
    var compNames = [];
    var compIds = [];

    var selectedItems = proj.selection;

    if (selectedItems.length < 1) {
      alert(
        "Whoops!\rYou don't have any project items selected. Select at least 1 project item and try again.",
      );
      return;
    }

    var found = false;

    for (var i = 0; i < selectedItems.length; i++) {
      var item = selectedItems[i];
      if (item instanceof CompItem) {
        found = true;
        comps.push(item);
        compNames.push(item.name);
        compIds.push(item.id);
      }
    }

    if (!found) {
      alert(
        "Whoops!\rYou don't have any comp items selected. Select atleast 1 comp item and try again.",
      );
      return;
    }

    return {
      comps: comps,
      compNames: compNames,
      compIds: compIds,
    };
  }

  /**
   * converts a hex code into a usable RGB array
   * @function hexToRGB
   * @param {string} hexValue - a 6-character string that makes up a hex code. Can be used with or without a '#'.
   * @returns {Array} a 3 element array that makes up a full RGB value
   */
  function hexToRGB(hexValue) {
    var hexTrim = hexValue.trim();
    var hexString = hexTrim;
    var finalHex = hexString.replace(/[#]/g, "");
    var hexColor = "0x" + finalHex;
    var r = hexColor >> 16;
    var g = (hexColor & 0x00ff00) >> 8;
    var b = hexColor & 0xff;

    return [r / 255, g / 255, b / 255];
  }

  /**
   * gets selected layers in comp
   * @function getSelectedLayers
   * @param {CompItem} comp - current active or selected comp
   * @return {Array} returns an array of selected layers in comp
   */
  function getSelectedLayers(comp) {
    if (!comp) return;
    var selLayers = comp.selectedLayers;
    if (selLayers.length < 1) {
      alert(
        "Whoops!\rYou don't have any layers selected in your comp. Select atleast 1 layer and try again.",
      );
      return;
    }

    return selLayers;
  }

  /**
   * gets selected properties on a layer
   * @function getSelectedProperties
   * @param {LayerCollection} layers - current selected layers in active comp
   * @return {array} selected keyframeable properties on a layer
   */

  function getSelectedProperties(layers) {
    if (!layers) return;

    var selLayerProps = [];
    var found = false;
    for (var b = 0; b < layers.length; b++) {
      var layer = layers[b];
      var selProps = layer.selectedProperties;
      for (var i = 0; i < selProps.length; i++) {
        var prop = selProps[i];
        if (prop.propertyType === PropertyType.PROPERTY && prop.canVaryOverTime) {
          found = true;
          selLayerProps.push(prop);
        }
      }
    }

    if (!found) {
      alert(
        "Whoops!\rYou don't have any keyframeable layer properties selected. Select atleast 1 keyframeable layer property and try again",
      );
      return;
    }

    return selLayerProps;
  }

  /**
   * gets selected keyframes on layers in the comp
   *
   * @param {Object} props - selected properties on selected layers
   * @return {Object} an object that stores arrays of selected keyframe objects, times, and values
   */
  function getSelectedKeyframes(props) {
    if (!props) return;
    var selKeys = [];
    var keyInSpatialTan = [];
    var keyInTemporalEase = [];
    var keyOutSpatialTan = [];
    var keyOutTemporalEase = [];
    var keyLabel = [];
    var selKeyVal = [];
    var found = false;
    for (var i = 0; i < props.length; i++) {
      var prop = props[i];
      if (prop.selectedKeys.length > 0) {
        found = true;
        for (var k = 0; k < prop.selectedKeys.length; k++) {
          var keyIndex = prop.selectedKeys[k];
          selKeys.push(keyIndex);
          selKeyVal.push(prop.keyValue(keyIndex));
          keyInSpatialTan.push(prop.keyInSpatialTangent(keyIndex));
          keyInTemporalEase.push(prop.keyInTemporalEase(keyIndex));
          keyOutSpatialTan.push(prop.keyOutSpatialTangent(keyIndex));
          keyOutTemporalEase.push(prop.keyOutTemporalEase(keyIndex));
          keyLabel.push(prop.keyLabel(keyIndex));
        }
      }
    }

    if (!found) {
      alert(
        "Whoops!\rYou don't have any keyframes selected. Select atleast 1 keyframe and try again.",
      );
      return;
    }

    return {
      selKeys: selKeys,
      selKeyVal: selKeyVal,
      keyInSpatialTan: keyInSpatialTan,
      keyInTemporalEase: keyInTemporalEase,
      keyOutSpatialTan: keyOutSpatialTan,
      keyOutTemporalEase: keyOutTemporalEase,
      keyLabel: keyLabel,
    };
  }

  /**
   * gets or creates a folder object based on the search term of the match string paramater
   * @function getOrCreateFolder
   * @param {object} proj - current AE project object
   * @param {string} folderName - a valid string used to search for a folder name
   * @return {object} - the folder object that was either created or found using the search parameter
   */

  function getOrCreateFolder(proj, folderName) {
    if (!proj) return;
    if (typeof folderName !== "string") {
      folderName = folderName.toString();
    }

    var folder = null;
    for (var i = 1; i <= proj.numItems; i++) {
      var item = proj.item(i);
      if (item instanceof FolderItem && item.name === folderName) {
        folder = item;
        return folder;
      }
    }

    if (folder === null) {
      folder = proj.items.addFolder(folderName);
    }
    return folder;
  }

  /**
   *
   * @function traverseFolder
   * @param {object} container - object with a number of items greater than 0
   * @param {Function} callback
   * @return {null}
   */
  function traverseFolder(container, callback) {
    for (var i = 1; i <= container.numItems; i++) {
      var item = container.item(i);

      var result = callback(item);
      if (result) return result;

      if (item instanceof FolderItem) {
        var nested = traverseFolder(item, callback);
        if (nested) return nested;
      }
    }
    return null;
  }

  /**
   *
   * @function traverseProperties
   * @param {CompItem} comp - object with a number of items greater than 0
   * @param {Function} callback -
   * @return {null}
   */
  function traverseProperties(layer, callback) {
    for (var b = 1; b <= layer.numProperties; b++) {
      var prop = layer.property(b);
      callback(prop);
      if (prop.numProperties > 0) {
        traverseProperties(prop, callback);
      }
    }
    return null;
  }

  /**
   *
   * @function traverseComps
   * @param {CompItem} comp - object with a number of items greater than 0
   * @param {Function} callback
   * @return {null}
   */
  function traverseComps(comp, callback, visited) {
    if (!visited) visited = {};

    if (visited[comp.id]) return;

    visited[comp.id] = true;

    for (var i = 1; i <= comp.numLayers; i++) {
      var layer = comp.layer(i);
      callback(layer);
      if (layer.source instanceof CompItem) {
        traverseComps(layer.source, callback, visited);
      }
    }
    return null;
  }

  /**
   * finds comp by name  via recursion
   * @function findCompByName
   * @param {string} name - a valid string used to search for a comp name
   * @return {CompItem}
   */

  function findCompByName(name) {
    return traverseFolder(app.project, function (item) {
      if (item instanceof CompItem && item.name === name) {
        return item;
      }
    });
  }

  /**
   * adds selected comps to the render queue and applies output module and token templates
   * @function addCompsToRQ
   * @param {CompItem} comps - an array of selected compositions in the project panel or the current active comp
   * @param {String} module - a string representing the Output Module Template
   * @param {String} tokenPath - a string representing the Output Destination Render Token
   * @param {Boolean} imageFlag - a boolean that determines if the output is a still frame output or full sequence
   * @returns nothing
   *
   */
  function addCompsToRQ(comps, module, tokenPath, imageFlag) {
    var proj = app.project;
    var renderQueue = proj.renderQueue;

    while (renderQueue.numItems > 0) {
      renderQueue.item(1).remove();
    }

    for (var i = 0; i < comps.length; i++) {
      var comp = comps[i];
      if (imageFlag) {
        comp.workAreaStart = 0;
        comp.workAreaDuration = comp.frameDuration * 1;
      } else {
        comp.workAreaStart = 0;
        comp.workAreaDuration = comp.duration;
      }
      for (var b = 1; b <= proj.numItems; b++) {
        var item = proj.item(b);
        if (item.id === comp.id) {
          var rqItem = renderQueue.items.add(comp);
          var rqOM = rqItem.outputModule(1);
          rqOM.applyTemplate(module);
          var fileInfo = {
            "Output File Info": {
              "Full Flat Path": tokenPath,
            },
          };
          rqOM.setSettings(fileInfo);
          //   rqOM.file = new File(tokenPath);
        }
      }
    }
    return;
  }

  return {
    getProj: getProj,
    getActiveComp: getActiveComp,
    getSelectedComps: getSelectedComps,
    hexToRGB: hexToRGB,
    getSelectedLayers: getSelectedLayers,
    getSelectedProperties: getSelectedProperties,
    getOrCreateFolder: getOrCreateFolder,
    addCompsToRQ: addCompsToRQ,
    getSelectedKeyframes: getSelectedKeyframes,
    traverseFolder: traverseFolder,
    traverseProperties: traverseProperties,
    traverseComps: traverseComps,
    findCompByName: findCompByName,
  };
})();
