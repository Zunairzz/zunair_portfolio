import React from "react";
import {FaFacebookF, FaGithub, FaInstagram, FaTwitter} from "react-icons/fa";
import Base from "./Base";
import myImage from "../assests/images/ZunairResumeImage.jpeg";
import "../styles/ProfileCard.css";

const ProfileCard = () => {
    return (
        <Base>
            <div style={{margin: "150px 0 100px 0"}}
                 className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
                {/* Header Section */}
                <div
                    className="relative flex flex-col justify-center items-center text-white py-5"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?fit=crop&w=1400&q=80')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    {/* Black Transparent Overlay */}
                    <div className="absolute inset-0 bg-black opacity-60"></div>

                    {/* Content */}
                    <div className="relative z-10 flex flex-col items-center">
                        <img
                            className="w-28 h-28 rounded-full border-4 border-white shadow-md object-cover object-[center_bottom]"
                            src={myImage}
                            alt="profile"
                        />
                        <h1 className="text-2xl font-semibold mt-3">Zunair Sarwar</h1>
                        <p className="text-sm text-gray-200">
                            Full Stack Developer
                        </p>

                        <div className="flex space-x-4 mt-3">
                            <a style={{color: "#ff6600"}} href="#" className="hover:text-blue-400">
                                <FaTwitter/>
                            </a>
                            <a style={{color: "#ff6600"}} href="#" className="hover:text-blue-600">
                                <FaFacebookF/>
                            </a>
                            <a style={{color: "#ff6600"}} href="#" className="hover:text-pink-500">
                                <FaInstagram/>
                            </a>
                            <a style={{color: "#ff6600"}} href="#" className="hover:text-gray-400">
                                <FaGithub/>
                            </a>
                        </div>

                        <div className="mt-4 space-x-3">
                            <button
                                className="profile-btn">
                                DOWNLOAD CV
                            </button>
                            <button
                                className="hire-me-btn">
                                HIRE ME
                            </button>
                        </div>
                    </div>
                </div>

                {/* About and Bio Section */}
                <div className="p-6 grid md:grid-cols-2 gap-8">
                    <div>
                        <h2 className="text-xl font-semibold mb-3">About Me</h2>
                        <p className="text-gray-700 text-sm leading-relaxed mb-2">
                            Hello! I'm Walter Patterson. I am passionate about UI/UX design and
                            Web Design. I am a skilled{" "}
                            <span className="font-semibold">front-end developer</span> and
                            master of graphic design tools such as Photoshop and Sketch. I am a
                            quick learner and a team worker that gets the job done.
                        </p>
                        <p className="text-gray-700 text-sm leading-relaxed">
                            I can easily capitalize on low hanging fruits and quickly maximize
                            timely deliverables for real-time schemas.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold mb-3">Bio</h2>
                        <ul className="text-gray-700 text-sm space-y-2">
                            <li>
                                <strong>Age:</strong> 28
                            </li>
                            <li>
                                <strong>Email:</strong> walter@company.com
                            </li>
                            <li>
                                <strong>Skype:</strong> username@skype.com
                            </li>
                            <li>
                                <strong>Phone:</strong> +0718-111-0011
                            </li>
                            <li>
                                <strong>Address:</strong> 131 W, City Center, New York, U.S.A
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </Base>
    );
};

export default ProfileCard;
