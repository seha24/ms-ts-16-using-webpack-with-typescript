"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Autobind = Autobind;
// autobind decorator
function Autobind(target, methodName, descriptor) {
    var originalMethod = descriptor.value;
    var adjustedDescriptor = {
        configurable: true,
        enumerable: false,
        get: function () {
            var boundFn = originalMethod.bind(this);
            return boundFn;
        },
    };
    return adjustedDescriptor;
}
