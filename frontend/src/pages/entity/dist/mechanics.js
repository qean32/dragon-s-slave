"use strict";
exports.__esModule = true;
exports.Mechanics = void 0;
var ui_1 = require("@/component/ui");
var core_1 = require("@/component/core");
var side_1 = require("@/component/ui/side");
var config_1 = require("@/config");
exports.Mechanics = function (_a) {
    var _b = _a.mechanics, mechanics = _b === void 0 ? config_1.mechanicsMock : _b;
    return (React.createElement(core_1.Layout, { maxWidth: "max-w-[1400px]", breadcrumbs: [
            { label: 'Главная', href: '/' },
            { label: 'Персонажи', href: '/mechanicss' },
            { label: mechanics.name },
        ] },
        React.createElement("div", { className: "min-[900px]:grid-cols-[260px_1fr] min-[900px]:gap-8 2xl:grid-cols-[320px_1fr] 2xl:gap-10" },
            React.createElement("div", { className: "" }),
            React.createElement("div", { className: "flex min-w-0 flex-col gap-6" },
                React.createElement(side_1.Header, { data: mechanics }),
                React.createElement(side_1.Stats, { rating: mechanics.rating, votes: mechanics.votes, tags: mechanics.tags }),
                React.createElement(side_1.Description, { description: mechanics.description }),
                React.createElement(ui_1.Slider, { title: "\u0413\u0430\u043B\u0435\u0440\u0435\u044F" }, mechanics.gallery.map(function (image, index) { return (React.createElement(ui_1.GalleryCard, { key: index, image: image, alt: mechanics.name + " - " + (index + 1) })); })),
                React.createElement(ui_1.Slider, { title: "\u0421\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u0435" }, mechanics.related.map(function (mechanics) { return (React.createElement(ui_1.Card, { key: mechanics.id, data: mechanics, variant: "slider" })); })),
                React.createElement(side_1.Credits, { author: mechanics.author })))));
};
