import { BrowserRouter, Route, Routes } from "react-router-dom"
import * as page from '@/pages'
import { Sidebar } from "./component/widget/sidebar/sidebar"
import { ProtectedRouteAuth } from "./pages/protected-route"
import { MainLoader } from '@/component/widget'
import { Background } from "./component/ui"

export const Router = () => {
    return (
        <BrowserRouter>
            <MainLoader />
            <Sidebar />
            <Background />
            <Routes>
                <Route element={<page.TechWork />} path="/" />
                <Route element={<page.Auth />} path="/auth" />
                <Route element={<page.Test />} path="/test" />
                <Route element={<page.Catalog />} path="/catalog" />
                <Route element={<page.Hub />} path="/create" />

                <Route element={<page.Profile />} path="/profile/:id" />

                <Route element={<page.Character />} path="/character/:id" />
                <Route element={<page.Item />} path="/item/:id" />
                <Route element={<page.Map />} path="/map/:id" />
                <Route element={<page.Entity />} path="/entity/:id" />
                <Route element={<page.Mechanics />} path="/mechanics/:id" />

                <Route element={<ProtectedRouteAuth><page.CreateCharacter /></ProtectedRouteAuth>} path="/create-character" />
                <Route element={<ProtectedRouteAuth><page.CreateMap /></ProtectedRouteAuth>} path="/create-map" />
                <Route element={<ProtectedRouteAuth><page.CreateItem /></ProtectedRouteAuth>} path="/create-item" />
                <Route element={<ProtectedRouteAuth><page.CreateEntity /></ProtectedRouteAuth>} path="/create-entity" />
                <Route element={<ProtectedRouteAuth><page.CreateMechanics /></ProtectedRouteAuth>} path="/create-mechanics" />
                <Route element={<ProtectedRouteAuth><page.CreateTag /></ProtectedRouteAuth>} path="/create-tag" />

                <Route element={<page._404 />} path="*" />
            </Routes>
        </BrowserRouter>
    )
}
