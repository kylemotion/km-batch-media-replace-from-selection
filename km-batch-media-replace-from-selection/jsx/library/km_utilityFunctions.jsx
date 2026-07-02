//@include "./OS.jsx"

var kmUtilityFunctions = (function (){
    
    /**
     * A function that will convert a file into a binary string. Useful fo displaying images in script UI
     * @function getBinaryFile
     * @return {File} 
     */
   function fileToBinaryString() {

        var input = File.openDialog("choose a file to convert to source code");//new File("path/to/my/file")
        if (input === null) return;

        var rawData = readBinaryFile(input);
        var variableName = stringToValidVariableName(input.name);
        var sourceCode = convertRawDataToSourceCode(rawData, variableName);
        writeTextFile(input.fsName + ".jsx", sourceCode);


        function convertRawDataToSourceCode(rawData, variableName) {
                var contentAsString = rawData.toSource();
                var sourceCode = "var " + variableName + " = " + contentAsString + ";\n";
                return sourceCode;
        };

        function readBinaryFile(file) {
                file.encoding = "BINARY";
                file.open("r");
                var content = file.read();
                file.close();
                return content;
        };

        function writeTextFile(filePath, content) {
                var output = new File(filePath);
                output.open("w");
                output.encoding = "UTF-8";
                output.write(sourceCode);
                output.close();
                alert("Success!\rYou're jsx file is located here:\r\r" + output.fsName);
                var binaryLocation = output.parent;
                binaryLocation.execute();
        };

        function stringToValidVariableName(string) {
                return string.replace(/\W/g, "")   // remove anything that is not letter, digit or _
                        .replace(/^\d+/, "");  // remove any digits at the beginning
        };
}


    /**
     * A function to load CSV data and bring in data from an array
     *
     * @param {object} options - Encoding object to determing encoding type. Acceptable keys are 'encoding' or 'separatorSymbol'. Ex:{encoding: "ascii", separatorSymbol: ;};
     * @return {Array} - CSV Data from a chosen CSV file 
     */
    function loadCSVFromFile(options){
        var file = File.openDialog("Select a .CSV file to parse data from")
        function parseCSVString(csvString, options){
            options = options || {};
            var separatorSymbol = options.separatorSymbol || ",";
        
            var currentRow = 0;
            var currentColumn = -1; // will be increased to 0 during first loop iteration
            var thisCell = "";
            var i;
            var token;
            var cellStart = true;
            var insideQuote;
        
            function nextTokenLookAhead(){
                var nextTokenId = i + 1;
                return (nextTokenId <csvString.length ? csvString[nextTokenId]:"")
            }
        
            function processLineBreaks(){
                addCsvCellToData(thisCell, currentRow, currentColumn);
                cellStart = true;
                currentRow++;
                currentColumn = -1;
            }
        
            
        
            function processCellStart(){
                
                        thisCell = "";
                        currentColumn++;
                        insideQuote = (token == '"');
                        if(insideQuote){
                            i++;
                            token = csvString[i]
                        }

                        if(!insideQuote){
                            thisCell += token;
                        }

                cellStart = false;
            }
            
            for (i=0; i< csvString.length; i++){
                token = csvString[i];
                if(cellStart){
                    processCellStart();
                }
        
                else if(!insideQuote && token == separatorSymbol){
                    addCsvCellToData(thisCell, currentRow, currentColumn);
                    cellStart = true;
        
                }
        
                else  if(!insideQuote && token == "\n"){
                    processLineBreaks()
                }
        
                else  if(!insideQuote && token == "\r" && nextTokenLookAhead() == "\n"){
                    i++;
                    processLineBreaks();
                }
                else if(insideQuote && token == '"'){
                    if(nextTokenLookAhead() == '"'){
                        i++;
                        thisCell += '"';
                    } 
                    else {
                        insideQuote = false;
                    }
                }
                else {
                    thisCell += token;
                }
            }
            return data
        
        };
    
        function addCsvCellToData(cellData, row, column){
            if(data == undefined){
            data = [];
            }
    
            if(data[row] == undefined){
            data[row] = [];
            }
    
            data[row][column] = cellData
    }
        
        var data;
        options = options || {}
        file.encoding = options.encoding || "utf-8";
        if(!(file.open("r"))){
            throw new Error("Could not open file: " + file.error) ;
        }

        var rawData = file.read();
        file.close();
        if(file.error != "") throw new Error("Could not read file:" + file.error);

        return parseCSVString(rawData, options);

    };

   /**
     * reads and parses JSON file from supplied file path on disk
     * @function readJSONFile()
     * @param {string} filePath - file path to local JSON path
     * @return {Array} Array of values from external JSON file 
     */
    function readJSONFile(filePath){
        var file = new File(filePath);
        if(!file.exists) return null;

        file.open('r');
        var content = file.read();
        file.close();

        try {
            return JSON.parse(content);
        } catch (err){
            alert("JSON parse error: " + err);
            return null;
        }
    }


     /**
      *
      *
      * @param {String} filePath - OS specific file path
      * @param {Object} obj - 
      * @return {Boolean} true or false
      */
     function writeJSON(filePath, obj){
        var file = new File(filePath);
        if(!file.parent.exists){
            file.parent.create();
        }

        if(!file.open("w")){
            alert("Could not open JSON file for writing");
            return false
        }

        file.write(JSON.stringify(obj, null, 2));
        file.close();

        return true
    }


    /**
     *
     *
     * @param {String} filePath - OS specific file path
     * @param {String} key - unique name given to name of array in the main object
     * @param {Array} value - collection of items to be added to JSON file
     * @return {Object} JSON data from file
     */
    function updateJSON(filePath, key, value){
        var data = readJSON(filePath);

        data[key] = value;
        writeJSON(filePath, data);
        return data;
    }

    
    /**
     *
     *
     * @param {String} filePath - OS specific file path
     * @param {Object} updates - key value pairs
     * @return {Object} JSON data from file
     */
    function updateJSONBatch(filePath, updates){
        var data = readJSON(filePath);

        for(var key in updates){
            data[key] = updates[key];
        }

        writeJSON(filePath, data);
        return data;
    }


    /**
         * removes trailing characters from file names
         *
         * @function removeTrailingCharacters
         * @param {String} fileName - file system name of a file
         * @param {Extension} extension - a file extension you're wanting to find and replace trailing characters. DO NOT INCLUDE the period "." in the parameter
         * @return {String} an amended file name without 
         */
        function removeTrailingCharacters(fileName, extension) {
            return fileName.replace(/\.extenstion\d+$/i, "." + extension.toSring());
        }



    /**
     * gets all AE script files with either a jsx or jsxbin file extension
     *  @function getScriptFiles
     * @param {String} path - valid folder path location
     * @return {Object} - a JSON object composed of script fs names
     */
    function getScriptFiles(path){
        var folder = Folder(path);
            if(folder.exists){
                var files = folder.getFiles();
            }

            var scriptFiles = [];
            for(var i=0; i<files.length; i++){
                var file = files[i];
                if(file.name.indexOf("jsx") !== -1 || file.name.indexOf("jsxbin") !== -1){
                    scriptFiles.push(file.fsName)
                }
            }

            return JSON.stringify(scriptFiles);

        }


    /**
     * A function that will eval a script file given a valid FS string
     * 
     * @function runScript
     * @param {String} scriptPath - a valid file path derived from fsName
     */
    function runScript(scriptPath){
        var scriptFile = File(scriptPath);
        $.evalFile(scriptFile);
    }





    return {
        fileToBinaryString: fileToBinaryString,
        loadCSVFromFile: loadCSVFromFile,
        readJSONFile: readJSONFile,
        writeJSON: writeJSON,
        updateJSON: updateJSON,
        removeTrailingCharacters: removeTrailingCharacters,
        getScriptFiles: getScriptFiles,
        runScript: runScript
    };
}());