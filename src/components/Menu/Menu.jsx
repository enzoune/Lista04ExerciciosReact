import './Menu.css';

function Menu(props) {
    return (
        <>
            <nav className='menu'>
                <ul>
                    <li><a href="#">{props.menu1}</a></li>
                    <li><a href="#">{props.menu2}</a></li>
                    <li><a href="#">{props.menu3}</a></li>
                    <li><a href="#">{props.menu4}</a></li>
                </ul>
            </nav>
        </>
    );
}

export default Menu;