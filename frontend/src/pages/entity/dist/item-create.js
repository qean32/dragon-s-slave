"use strict";
exports.__esModule = true;
exports.CreateItem = void 0;
var react_router_dom_1 = require("react-router-dom");
var core_1 = require("@/component/core");
var ui_1 = require("@/component/ui");
var widget_1 = require("@/component/widget");
exports.CreateItem = function () {
    var navigate = react_router_dom_1.useNavigate();
    return (React.createElement(core_1.Layout, { maxWidth: "max-w-[800px]", breadcrumbs: [
            { label: 'Главная', href: '/' },
            { label: 'Предметы', href: '/items' },
            { label: 'Создание' },
        ] },
        React.createElement(ui_1.DragonBackground, null),
        React.createElement("div", { className: "relative" },
            React.createElement("header", { className: "mb-8 flex flex-col gap-2" },
                React.createElement("h1", { className: "text-3xl font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl" }, "\u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442"),
                React.createElement("div", { className: "mt-1 h-1 w-16 rounded-full bg-linear-to-r from-dragon-magic to-transparent" })),
            React.createElement("div", { className: "rounded-2xl bg-dark-primary/60 p-5 shadow-2xl backdrop-blur-sm sm:p-7 2xl:p-9" },
                React.createElement(widget_1.ItemForm, { onSuccess: function (data) {
                        console.log('created', data);
                        navigate('/items');
                    }, onCancel: function () { return navigate(-1); } })))));
};
