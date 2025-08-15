
import './Header.css'
import Links from './Links'

export default function Header() {
    return (
        <div>
            <div className="navi">
                <h1>Logo</h1>
               
                <div className="icons">
                    <div className="btn_1">search</div>
                    <div className="btn_2">heart</div>
                    <div className="btn_3">Basket</div>
                </div>
                <div className="toolbar">

                </div>
            </div> <Links />
        </div>

    )
}

