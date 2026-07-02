/**
 * Kyle Harter's Script UI library
 * @module km-scriptUI-functions
 * @author Kyle Harter
 * @returns {object} returns exported modules to be used in other jsx files
 */

var kmScriptUI = (function(){

    var scriptName = "insert-script name";
    
    /**
     * shows help window for script
     * @function showHelp
     * @return {Object} a script UI window
     */

    function showHelp(){

    var settingsWindow = new Window("palette", "About " + scriptName, undefined, {closeButton: true, resizeable: true});
    settingsWindow.orientation = 'column';
    settingsWindow.alignChildren = ["fill", "fill"];

    var editTextGroup = settingsWindow.add("group", undefined, "Middle Info Group");
    editTextGroup.orientation = 'column';
    editTextGroup.alignChildren = ["left", "top"];
    var helpMessage = 
'ABOUT '+scriptName.toUpperCase()+'\r\r\
INSERT INFO ABOUT SCRIPT HERE\r\r\
------------------------\
HOW TO USE '+scriptName.toUpperCase()+':\r\r\
STEP ##: STEP DETAIL\r\
INSERT STEP DETAIL HERE\r\r\
-----------\r\
'
var textBox = editTextGroup.add("edittext", undefined, helpMessage, {multiline: true, readonly: true ,scrollable: true});
textBox.justify = "left";
textBox.alignment = ["fill","fill"];
textBox.preferredSize = [600,200];

var creatorInfo = 
''+scriptName+' v1.0\r\
Script created by Kyle Harter\r\
www.kylemotion.com'


    var bottomGroup = settingsWindow.add("group", undefined, "bottomGroup");
    bottomGroup.orientation = "row";
    bottomGroup.alignChildren = ["fill", "center"];
    var creatorGroup = bottomGroup.add("group", undefined, "Creator Info Group")
    var creatorStatic = creatorGroup.add("statictext", undefined, creatorInfo, {multiline: true});
    var closeGroup = bottomGroup.add("group", undefined, "Close Group");
    closeGroup.alignChildren = ["right", "center"];
    var closeButton = closeGroup.add("button", undefined, "Close");
    closeButton.preferredSize = [-1, 30];


    creatorStatic.addEventListener("mousedown", function () {
        var userOS = OS
        var launchCode = userOS.openUrl("https://www.kylemotion.com/")
    });

    closeButton.addEventListener("mousedown", function(){settingsWindow.close()}) 

    
    settingsWindow.hide();
    settingsWindow.show();
    

    }

    return {
        showHelp: showHelp
    }
})()