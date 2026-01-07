import TrezorLogo from "../TrezorLogo";

const LeftPanel = () => {
    return (
        <div className="w-full h-full lg:h-screen flex  lg:flex-col space-x-8 items-start space-y-16 lg:ps-[18%] justify-center bg-white p-8 text-center">
            <TrezorLogo />
            <h1 className="text-6xl font-bold text-gray-800">Welcome!</h1>
        </div>
    );
};

export default LeftPanel;