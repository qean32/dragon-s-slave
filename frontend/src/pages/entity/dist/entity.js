"use strict";
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
exports.Entity = void 0;
var ui_1 = require("@/component/ui");
var core_1 = require("@/component/core");
var side_1 = require("@/component/ui/side");
var config_1 = require("@/config");
exports.Entity = function (_a) {
    var _b = _a.entity, entity = _b === void 0 ? config_1.entityMock : _b;
    return (React.createElement(core_1.Layout, { maxWidth: "max-w-[1400px]", breadcrumbs: [
            { label: 'Главная', href: '/' },
            { label: 'Персонажи', href: '/entitys' },
            { label: entity.name },
        ] },
        React.createElement("div", { className: "grid grid-cols-1 gap-6 min-[900px]:grid-cols-[260px_1fr] min-[900px]:gap-8 2xl:grid-cols-[320px_1fr] 2xl:gap-10" },
            React.createElement(side_1.Left, { entityId: entity.id, images: __spreadArrays([entity.label], entity.gallery) }),
            React.createElement("div", { className: "flex min-w-0 flex-col gap-6" },
                React.createElement(side_1.Header, { data: entity }),
                React.createElement(side_1.Stats, { rating: entity.rating, votes: entity.votes, tags: entity.tags }),
                React.createElement(side_1.Description, { description: entity.description }),
                React.createElement(ui_1.Slider, { title: "\u0413\u0430\u043B\u0435\u0440\u0435\u044F" }, entity.gallery.map(function (image, index) { return (React.createElement(ui_1.GalleryCard, { key: index, image: image, alt: entity.name + " - " + (index + 1) })); })),
                React.createElement(ui_1.Slider, { title: "\u0421\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u0435" }, entity.related.map(function (item) { return (React.createElement(ui_1.Card, { key: item.id, data: item, variant: "slider" })); })),
                React.createElement(side_1.Credits, { author: entity.author })))));
};
