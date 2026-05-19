import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/public";
import PublicLayout from "./layout/public";
import Books from "./pages/public/books";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import AdminLayout from "./layout/admin";
import Dashboard from "./pages/admin";
import AdminBooks from "./pages/admin/books";
import BookCreate from "./pages/admin/books/create";
import AdminGenres from "./pages/admin/genre";
import GenreCreate from "./pages/admin/genre/create";
import AdminAuthors from "./pages/admin/author";
import AuthorCreate from "./pages/admin/author/create";
import BookEdit from "./pages/admin/books/edit";
import ShowBook from "./pages/public/books/show";
import AuthorEdit from "./pages/admin/author/edit";
import GenreEdit from "./pages/admin/genre/edit";
import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminUsers from "./pages/admin/user";
import AdminTransactions from "./pages/admin/transaction";
import HistoryTransaction from "./pages/public/books/history";
import AboutUs from "./pages/public/about";
import Cart from "./pages/public/cart";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<AboutUs />} />

            <Route path="books">
              <Route index element={<Books />} />
              <Route path="show/:id" element={<ShowBook />} />
              <Route path="history" element={<HistoryTransaction />} />
              <Route path="cart" element={<Cart />} />
            </Route>
          </Route>

          {/* Auth */}
          <Route element={<GuestRoute />}>
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </Route>

          {/* Admin */}
          <Route element={<ProtectedRoute adminOnly={true} />}>
            <Route path="admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="books">
                <Route index element={<AdminBooks />} />
                <Route path="create" element={<BookCreate />} />
                <Route path="edit/:id" element={<BookEdit />} />
              </Route>

              <Route path="users">
                <Route index element={<AdminUsers />} />
              </Route>

              <Route path="transactions">
                <Route index element={<AdminTransactions />} />
              </Route>

              <Route path="genres">
                <Route index element={<AdminGenres />} />
                <Route path="create" element={<GenreCreate />} />
                <Route path="edit/:id" element={<GenreEdit />} />
              </Route>

              <Route path="authors">
                <Route index element={<AdminAuthors />} />
                <Route path="create" element={<AuthorCreate />} />
                <Route path="edit/:id" element={<AuthorEdit />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
