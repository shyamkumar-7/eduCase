import { useEffect, useState } from "react";
import profileImg from "../assets/young-man.png";
import camera from '../assets/camera.png'

const Settings = () => {
  const [user, setUser] = useState({
    fullName: "Marry Doe",
    email: "Marry@Gmail.Com",
    description:
      "Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquam Erat, Sed Diam",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("user"));
    if (saved) {
      setUser((prev) => ({
        ...prev,
        fullName: saved.fullName || prev.fullName,
        email: saved.email || prev.email,
      }));
    }
  }, []);

  return (
    <div className="min-h-screen flex justify-center items-center  bg-gray-100">
      <div className="w-[375px] min-h-screen bg-white  border border-gray-400 p-4">
        <h2 className="text-lg font-semibold text-gray-900 border-b pb-3">
          Account Settings
        </h2>

        <div className="flex items-center gap-4 mt-6  pb-6 border-b ">
          <div className="relative">
            <img
              src={profileImg}
              alt="profile"
              className="w-16 h-16 rounded-full object-cover"
            />

            <div className="absolute  h-[24px] w-[24px] bottom-0 right-0 bg-violet-600 rounded-full p-1">
              <img src={camera} alt="camera-icon" />
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold text-gray-900">{user.fullName}</h3>
            <p className="text-sm text-gray-600">{user.email}</p>
          </div>
        </div>

        <p className="text-sm text-gray-700 mt-6 leading-relaxed border-b border-dashed pb-4">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
          <br /> Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut <br />
          Labore Et Dolore Magna Aliquam Erat, Sed Diam
        </p>

      </div>
    </div>
  );
};

export default Settings;
