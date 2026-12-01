"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = void 0;
const multer_1 = __importDefault(require("multer"));
const multer_enums_1 = require("../enums/multer.enums");
const os_1 = require("os");
const upload = ({ storageKey = multer_enums_1.MulterEnum.DiskStorage }) => {
    const storage = storageKey == multer_enums_1.MulterEnum.MemoryStorage ? multer_1.default.memoryStorage() : multer_1.default.diskStorage({
        destination: (req, file, cb) => {
            cb(null, (0, os_1.tmpdir)());
        },
        filename: (req, file, cb) => {
            let uniqueName = `${Date.now()}-${file.originalname}`;
            cb(null, uniqueName);
        }
    });
    return (0, multer_1.default)({ storage });
};
exports.upload = upload;
