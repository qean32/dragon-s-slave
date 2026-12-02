"use strict";
exports.__esModule = true;
exports.CreateEntity = void 0;
var react_router_dom_1 = require("react-router-dom");
var core_1 = require("@/component/core");
var ui_1 = require("@/component/ui");
var widget_1 = require("@/component/widget");
exports.CreateEntity = function () {
    var navigate = react_router_dom_1.useNavigate();
    return (React.createElement(core_1.Layout, { maxWidth: "max-w-[800px]", breadcrumbs: [
            { label: 'Главная', href: '/' },
            { label: 'Сущности', href: '/entities' },
            { label: 'Создание' },
        ] },
        React.createElement(ui_1.DragonBackground, null),
        React.createElement("div", { className: "relative" },
            React.createElement("header", { className: "mb-8 flex flex-col gap-2" },
                React.createElement("h1", { className: "text-3xl font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl" }, "\u041D\u043E\u0432\u0430\u044F \u0441\u0443\u0449\u043D\u043E\u0441\u0442\u044C"),
                React.createElement("div", { className: "mt-1 h-1 w-16 rounded-full bg-linear-to-r from-dragon-magic to-transparent" })),
            React.createElement("div", { className: "rounded-2xl bg-dark-primary/60 p-5 shadow-2xl backdrop-blur-sm sm:p-7 2xl:p-9" },
                React.createElement(widget_1.EntityForm, { onSuccess: function (data) {
                        console.log('created', data);
                        navigate('/entities');
                    }, onCancel: function () { return navigate(-1); } })))));
};
