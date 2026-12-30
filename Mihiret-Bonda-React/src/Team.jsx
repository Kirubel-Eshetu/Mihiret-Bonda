import React from "react";
import './Team.css';

const Team = () => {
    return (
        <div>
            <h3>Our Team </h3>
                <article id="team">
                    <div className="teamcontainer">
                        <div className="ceopictureteam">
                            <figure>
                                <img src="Cloth-shop-CEO.jpg" alt="Cloth shop CEO" />
                                <figcaption><strong><i>Sister Mihiret</i></strong><br />
                                    <i>Founder and Chief Executive Officer</i><br />
                                    April 20, 2023 - Present
                                </figcaption>
                            </figure>
                        </div>

                        <div className="csopicture">
                            <figure>
                                <img src="Cloth-shop-sales.webp" alt="Cloth shop sales" />
                                <figcaption><strong><i>Bezawit</i></strong><br />
                                    <i>Chief Sales Officer</i><br />
                                    September 01, 2024 - Present
                                </figcaption>
                            </figure>
                        </div>

                        <div className="ctopicture">
                            <figure>
                                <img src="Cloth-shop-CTO.jpg" alt="Cloth shop CTO" />
                                <figcaption><strong><a href="https://kirubel-portfoliokr.vercel.app/"><i>Kirubel</i></a></strong><br />
                                    <i>Chief Sales Officer</i><br />
                                    May 01, 2023 - Present
                                </figcaption>
                            </figure>
                        </div>

                    </div>
                </article>
        </div>
    )
};

export default Team;