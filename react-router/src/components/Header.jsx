import NavHeader from "./NavHeader";

function Header(props) {
    const title = props.title;
    // console.log("title in Header:", title);
    return (
        <>
            <header>
                <h1>{props.title}</h1>
                <NavHeader />
            </header>
        </>
    );
}

export default Header;
