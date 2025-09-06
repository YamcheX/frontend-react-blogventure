import React from "react";
import "./Navigation.css";
import smallLogo from "../../assets/logo-small.png";
import {NavLink} from "react-router-dom";

function Navigation () {
    const isActive = true;
    return (
        <div className="nav-wrapper">
            <div className="inner-container">
                <img className="logo" src={smallLogo} alt="Company logo"/>
                <h3>BlOgventure</h3>
            </div>
            <nav className="nav-menu">
                <ul>
                    <li><NavLink className={({isActive}) => isActive ? "active-menu-link" : "default-menu-link"}
                                 to="/">Home</NavLink></li>
                    <li><NavLink className={({isActive}) => isActive ? "active-menu-link" : "default-menu-link"}
                                 to="/blogs">Alle posts</NavLink></li>
                    <li><NavLink className={({isActive}) => isActive ? "active-menu-link" : "default-menu-link"}
                                 to="/newpost">Nieuwe post maken</NavLink></li>
                </ul>
            </nav>

        </div>
    );
}
export default Navigation;