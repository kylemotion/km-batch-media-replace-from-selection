/**
 * Kyle Harter systems function library
 * @module km-system-functions
 * @author kylenmotion@gmail.com
 * @returns {object} returns exported modules to be used in other jsx files
 */

var kmSystemsLib = (function () {
  /**
   *
   *
   * @param {String} folderPath - valid file system string
   * @return {Folder} returns folder object
   */
  function getSystemFolder(folderPath) {
    if (!folderPath) {
      alert(
        "Whoops!\rYou didn't enter a valid folder path string. Enter a valid folder path string and try again.",
      );
      return;
    }

    var folder = new Folder(folderPath);

    if (!folder.exists) {
      folder.create();
    }

    return folder;
  }

  /**
   *
   *
   * @param {File} file - file system object
   * @param {Array} contents - an array that holds an object of data to be logged
   * @param {String} logTitle - valid string to be placed in the title of the log file
   * @return {String} Contents of the log file
   */
  function writeLogFile(file, contents, logTitle) {
    var logTitle = "<----- " + logTitle + "----->";
    var newDate = new Date();
    var systemLogTime = newDate.toString();
    var logFile = logTitle + "\r" + "Logged At: " + systemLogTime + "\r\r";

    for (var i = 0; i < contents.length; i++) {
      var currentObj = contents[i];
      for (var key in currentObj) {
        if (currentObj.hasOwnProperty(key)) {
          logFile += key + ": " + currentObj[key] + "\r";
        }
      }
    }

    if (!file) {
      file.open("w");
    } else {
      file.open("a");
    }
    file.write(logFile);
    file.close();

    return logFile;
  }

  return {
    getSystemFolder: getSystemFolder,
    writeLogFile: writeLogFile,
  };
})();
