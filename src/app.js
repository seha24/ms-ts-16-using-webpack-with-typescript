"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//import {  } from
var project_input_1 = require("./components/project-input");
var project_list_1 = require("./components/project-list");
// new ProjectInput();
var prjInput = new project_input_1.ProjectInput();
var activePrjList = new project_list_1.ProjectList('active');
var finishedPrjList = new project_list_1.ProjectList('finished');
