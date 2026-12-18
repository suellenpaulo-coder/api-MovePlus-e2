import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import RotaProtegida from "./components/RotaProtegida";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Home from "./pages/Home";
import Treino from "./pages/Treino";
import Assinatura from "./pages/Assinatura";

export default function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <div className="scanlines" aria-hidden="true" />
                <BrowserRouter>
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route path="/cadastro" element={<Cadastro />} />

                        <Route
                            path="/"
                            element={
                                <RotaProtegida>
                                    <Home />
                                </RotaProtegida>
                            }
                        />
                        <Route
                            path="/treino"
                            element={
                                <RotaProtegida>
                                    <Treino />
                                </RotaProtegida>
                            }
                        />
                        <Route
                            path="/treino/:id"
                            element={
                                <RotaProtegida>
                                    <Treino />
                                </RotaProtegida>
                            }
                        />
                        <Route
                            path="/assinatura"
                            element={
                                <RotaProtegida>
                                    <Assinatura />
                                </RotaProtegida>
                            }
                        />

                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </BrowserRouter>
            </AuthProvider>
        </ThemeProvider>
    );
}
