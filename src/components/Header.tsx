import SearchForm from "@/components/SearchForm";

import UserInfo from "@/components/UserInfo";
import {IGenre} from "@/models/IFilm";
import GenreFilter from "@/components/GenerFilter";

interface Props {
    genres: IGenre[];
}

export default function Header({genres}: Props) {
    return (
        <header className="main-header">
            <div className="header-left">
                <h1 className="logo">MoviesApp</h1>
                <GenreFilter genres={genres}/>
            </div>

            <div className="header-center">
                <SearchForm/>
            </div>

            <div className="header-right">
                <UserInfo/>
            </div>
        </header>
    );
}