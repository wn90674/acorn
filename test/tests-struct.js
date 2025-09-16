// Tests for `ExportNamedDeclaration`

if (typeof exports !== "undefined") {
  var driver = require("./driver.js");
  var test = driver.test, testFail = driver.testFail;
}

//------------------------------------------------------------------------------
// struct xx {}
//------------------------------------------------------------------------------

test("struct A{}", {
  "type": "Program",
  "start": 0,
  "end": 24,
  "body": [
    {
      "type": "ExportNamedDeclaration",
      "start": 0,
      "end": 24,
      "declaration": null,
      "specifiers": [
        {
          "type": "ExportSpecifier",
          "start": 8,
          "end": 9,
          "local": {
            "type": "Identifier",
            "start": 8,
            "end": 9,
            "name": "x"
          },
          "exported": {
            "type": "Identifier",
            "start": 8,
            "end": 9,
            "name": "x"
          }
        }
      ],
      "source": {
        "type": "Literal",
        "start": 16,
        "end": 24,
        "value": "source",
        "raw": "\"source\""
      },
      "attributes": []
    }
  ],
  "sourceType": "module"
}, { sourceType: "module", ecmaVersion: 16 })
