import React, { useContext, useState } from "react";
import Hero_Img from "../assets/hero-img.png";
import APP_FEATURES from "../utils/data";
import { useNavigate } from "react-router-dom";
import { LuArrowRight, LuSparkles, LuShieldCheck, LuBrainCircuit, LuBookOpen } from "react-icons/lu";
import Modal from "../components/Modal";
import Login from "./Auth/Login";
import SignUp from "./Auth/SignUp";
import { UserContext } from "../context/userContext";
import ProfileInfoCard from "../components/Cards/ProfileInfoCard";

function LandingPage() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [openAuthModel, setOpenAuthModel] = useState(false);
  const [currentPage, setCurrentPage] = useState("login");

  const handleCTA = () => {
    if (!user) {
      setOpenAuthModel(true);
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <>
      <div className="w-full min-h-full px-5 relative overflow-hidden text-slate-900">
        <div className="absolute top-0 left-0 h-80 w-80 rounded-full bg-violet-300/40 blur-3xl" />
        <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-cyan-300/50 blur-3xl" />

        <div className="container mx-auto px-4 pt-6 pb-20 relative z-10">
          <header className="flex justify-between items-center mb-14 gap-4">
            <div className="text-xl md:text-2xl font-bold tracking-[0.24em] text-slate-900 uppercase">
              AcePrep
            </div>
            {user ? (
              <ProfileInfoCard />
            ) : (
              <div className="flex items-center gap-2 flex-wrap justify-end">
                <button
                  onClick={() => {
                    setCurrentPage("login");
                    setOpenAuthModel(true);
                  }}
                  className="bg-white text-slate-900 border border-violet-200 px-4 py-2.5 rounded-full text-sm font-semibold cursor-pointer shadow-sm hover:shadow-md transition-all"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    setCurrentPage("signup");
                    setOpenAuthModel(true);
                  }}
                  className="soft-button text-white px-4 py-2.5 rounded-full text-sm font-semibold cursor-pointer shadow-lg"
                >
                  Sign Up
                </button>
              </div>
            )}
          </header>

          <section className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-center mb-14">
            <div className="soft-card rounded-[32px] p-8 md:p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 text-violet-700 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.18em]">
                <LuSparkles /> AI POWERED
              </div>

              <h1 className="text-4xl md:text-6xl font-semibold mt-5 leading-tight">
                Practice for interviews
                <br />
                <span className="gradient-text font-bold">with confidence.</span>
              </h1>

              <p className="text-lg text-slate-600 mt-5 max-w-2xl">
                AcePrep turns interview prep into a guided workflow with role-specific
                questions, instant concept breakdowns, and structured practice sessions.
              </p>

              <div className="flex flex-wrap gap-3 mt-7">
                <button
                  onClick={handleCTA}
                  className="soft-button text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2"
                >
                  Get Started <LuArrowRight />
                </button>
                <div className="px-4 py-3 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">
                  1-on-1 style AI coaching for technical prep
                </div>
              </div>
            </div>

            <div className="soft-card rounded-[32px] p-4 md:p-6">
              <img src={Hero_Img} alt="Hero" className="w-full rounded-[24px] object-cover h-[360px] md:h-[420px]" />
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="soft-card rounded-[24px] p-5">
              <div className="text-violet-600 mb-3"><LuBrainCircuit size={24} /></div>
              <h3 className="text-lg font-semibold mb-2">Personalized Questions</h3>
              <p className="text-slate-600">Generate interview Q&A tailored to your role, experience, and topic focus.</p>
            </div>
            <div className="soft-card rounded-[24px] p-5">
              <div className="text-cyan-600 mb-3"><LuBookOpen size={24} /></div>
              <h3 className="text-lg font-semibold mb-2">Instant Learning</h3>
              <p className="text-slate-600">Follow-up explanations and concept clarity appear live as you prep.</p>
            </div>
            <div className="soft-card rounded-[24px] p-5">
              <div className="text-emerald-600 mb-3"><LuShieldCheck size={24} /></div>
              <h3 className="text-lg font-semibold mb-2">Structured Workflow</h3>
              <p className="text-slate-600">Manage sessions, save key questions, and keep your prep momentum visible.</p>
            </div>
          </section>
        </div>
      </div>

      <div className="w-full min-h-full mt-6 pb-10">
        <div className="container mx-auto px-4">
          <section className="mb-4">
            <h2 className="text-3xl font-bold text-center mb-8 text-slate-900">Why AcePrep feels different</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {APP_FEATURES.map((feature) => (
                <div key={feature.id} className="soft-card rounded-[24px] p-6">
                  <h3 className="text-lg font-semibold mb-3 text-violet-700">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="text-sm bg-slate-900 text-white text-center p-5">
        Made with 💜 by AcePrep
      </div>

      <Modal
        isOpen={openAuthModel}
        onClose={() => {
          setOpenAuthModel(false);
          setCurrentPage("login");
        }}
        hideHeader
      >
        <div>
          {currentPage === "login" && <Login setCurrentPage={setCurrentPage} />}
          {currentPage === "signup" && <SignUp setCurrentPage={setCurrentPage} />}
        </div>
      </Modal>
    </>
  );
}

export default LandingPage;
