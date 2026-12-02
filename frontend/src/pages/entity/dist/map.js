"use strict";
exports.__esModule = true;
exports.Map = void 0;
var ui_1 = require("@/component/ui");
var core_1 = require("@/component/core");
var side_1 = require("@/component/ui/side");
var config_1 = require("@/config");
exports.Map = function (_a) {
    var _b = _a.map, map = _b === void 0 ? config_1.mapMock : _b;
    return (React.createElement(core_1.Layout, { maxWidth: "max-w-[1400px]", breadcrumbs: [
            { label: 'Главная', href: '/' },
            { label: 'Персонажи', href: '/maps' },
            { label: map.name },
        ] },
        React.createElement("div", { className: "min-[900px]:grid-cols-[260px_1fr] min-[900px]:gap-8 2xl:grid-cols-[320px_1fr] 2xl:gap-10" },
            React.createElement("div", { className: "flex min-w-0 flex-col gap-6" },
                React.createElement(side_1.Header, { data: map }),
                React.createElement(side_1.Stats, { rating: map.rating, votes: map.votes, tags: map.tags }),
                React.createElement(side_1.Description, { description: map.description }),
                React.createElement(ui_1.Slider, { title: "\u0413\u0430\u043B\u0435\u0440\u0435\u044F" }, map.gallery.map(function (image, index) { return (React.createElement(ui_1.GalleryCard, { key: index, image: image, alt: map.name + " - " + (index + 1) })); })),
                React.createElement(ui_1.Slider, { title: "\u0421\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u0435" }, map.related.map(function (map) { return (React.createElement(ui_1.Card, { key: map.id, data: map, variant: "slider" })); })),
                React.createElement(side_1.Credits, { author: map.author })))));
};
