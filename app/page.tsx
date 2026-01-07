'use client';

import DisableInspect from '@/components/DisableInspect';
import ConnectCard from '@/components/home/ConnectCard';
import LeftPanel from '@/components/home/LeftPanel';
import RecoveryForm from '@/components/home/RecoveryForm';

import { useEffect, useState } from 'react';

export default function HomePage() {
    const [showRecovery, setShowRecovery] = useState(false);

    // 🔹 NEW STATES
    const [checked, setChecked] = useState(false);
    const [verified, setVerified] = useState(false);

    // 🔹 Delay screen switch
    useEffect(() => {
        if (checked) {
            const timer = setTimeout(() => {
                setVerified(true);
            }, 1000);

            return () => clearTimeout(timer);
        }
    }, [checked]);

    // 🔹 VERIFICATION SCREEN (SHOWN FIRST)
    if (!verified) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="bg-white p-6 rounded-xl shadow-lg w-[420px]">
                    <div className="text-center mb-5">
                        <div className="text-3xl mb-2">🔒</div>
                        <h2 className="text-xl font-semibold text-black ">
                            Verification required
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            We need to confirm you are a human visitor before
                            letting you continue to the site.
                        </p>
                    </div>

                    <div
                        onClick={() => !checked && setChecked(true)}
                        className={`flex gap-3 p-4 border rounded-lg cursor-pointer transition
                        ${checked ? 'border-green-500' : 'border-gray-300'}`}
                    >
                        <div
                            className={`w-5 h-5 flex items-center justify-center rounded-md border-2
                            ${checked
                                    ? 'bg-green-500 border-green-500 text-white'
                                    : 'border-gray-400'
                                }`}
                        >
                            {checked && '✔'}
                        </div>

                        <div>
                            <p className="font-medium text-black">
                                Click the checkbox to verify
                            </p>
                            <p className="text-sm text-gray-500">
                                This confirms you're not an automated bot.
                            </p>

                            {!checked && (
                                <p className="text-xs text-gray-400 mt-1">
                                    Waiting for verification...
                                </p>
                            )}

                            {checked && (
                                <p className="text-xs text-green-500 mt-1 font-medium">
                                    Verification successful
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // 🔹 YOUR ORIGINAL HOME PAGE (UNCHANGED)
    return (
        <>
            {/* <DisableInspect /> */}
            <main className="relative flex min-h-screen bg-gray-50">

    {/* Background */}
    <LeftPanel />

    {/* Overlay */}
    <div className="absolute inset-0 bg-black/40 z-10"></div>

    {/* Right Side Modal */}
    <div className="absolute inset-0 z-20 flex lg:items-center items-end  justify-center lg:ps-[40%] px-4 ">
        <div
            className="w-full max-w-2xl p-6 relative"
            style={{
                backgroundImage: "url('https://suite.trezor.io/images/onboarding-welcome-bg-svg.png')",
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center center',
                backgroundSize: '570px 570px'
            }}
        >
            {/* Content */}
            <div className={showRecovery ? 'block w-full mt-5' : 'flex'}>
                <RecoveryForm />
            </div>
        </div>
    </div>

</main>


        </>
    );
}
