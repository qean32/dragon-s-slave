import { BrowserRouter, Route, Routes } from "react-router-dom"
import * as page from '@/pages'
import { Sidebar } from "./component/widget/sidebar/sidebar"
import { ProtectedRouteAuth } from "./pages/protected-route"
import { MainLoader } from '@/component/widget'

export const Router = () => {
    return (
        <BrowserRouter>
            <MainLoader />
            <Sidebar />

            <Routes>
                <Route element={<page.Main />} path="/" />
                <Route element={<page.Test />} path="/test" />
                <Route element={<page.Catalog />} path="/catalog" />
                <Route element={<page.Hub />} path="/hub" />

                <Route element={<page.Card />} path="/character/:id" />
                <Route element={<page.Card />} path="/item/:id" />
                <Route element={<page.Card />} path="/map/:id" />
                <Route element={<page.Card />} path="/entity/:id" />
                <Route element={<page.Card />} path="/mechanics/:id" />

                <Route element={<ProtectedRouteAuth><page.CreateCard /></ProtectedRouteAuth>} path="/create-character" />
                <Route element={<ProtectedRouteAuth><page.CreateCard /></ProtectedRouteAuth>} path="/create-map" />
                <Route element={<ProtectedRouteAuth><page.CreateCard /></ProtectedRouteAuth>} path="/create-item" />
                <Route element={<ProtectedRouteAuth><page.CreateCard /></ProtectedRouteAuth>} path="/create-entity" />
                <Route element={<ProtectedRouteAuth><page.CreateCard /></ProtectedRouteAuth>} path="/create-mechanics" />
                <Route element={<ProtectedRouteAuth><page.CreateTag /></ProtectedRouteAuth>} path="/create-tag" />

                <Route element={<page.Profile />} path="/profile/:id" />
                <Route element={<page.Auth />} path="/auth" />
                <Route element={<page.ChangePassword />} path="/change-psw" />
                <Route element={<page.ResetPassword />} path="/reset-psw" />

                <Route element={<page._404 />} path="*" />
            </Routes>
        </BrowserRouter>
    )
}
