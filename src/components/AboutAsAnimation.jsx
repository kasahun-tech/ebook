import { motion, useAnimation } from "framer-motion";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  PerspectiveCamera,
} from "@react-three/drei";
import { useState, useRef, useEffect } from "react";
import { FaBookOpen, FaChild, FaSchool, FaHeart } from "react-icons/fa";
import * as THREE from "three";

const FullStoryModal = ({ isOpen, onClose, title, content, color }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="bg-white rounded-3xl w-[90%] max-w-2xl max-h-[80vh] overflow-y-auto p-8 relative shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-500 hover:text-gray-800 text-2xl"
        >
          ×
        </button>
        <h2 className="text-2xl font-cartoon mb-4" style={{ color }}>
          {title}
        </h2>
        <p className="text-gray-700 whitespace-pre-line leading-relaxed">
          {content}
        </p>
      </div>
    </div>
  );
};

const SceneBackground = ({ gradient }) => {
  const { scene } = useThree();
  const textureRef = useRef();

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    const grd = ctx.createLinearGradient(0, 0, 0, canvas.height);

    if (gradient.includes("#a78bfa")) {
      grd.addColorStop(0, "#a78bfa");
      grd.addColorStop(1, "#d8b4fe");
    } else if (gradient.includes("#60a5fa")) {
      grd.addColorStop(0, "#60a5fa");
      grd.addColorStop(1, "#93c5fd");
    } else if (gradient.includes("#34d399")) {
      grd.addColorStop(0, "#34d399");
      grd.addColorStop(1, "#6ee7b7");
    } else if (gradient.includes("#f472b6")) {
      grd.addColorStop(0, "#f472b6");
      grd.addColorStop(1, "#fbcfe8");
    } else {
      grd.addColorStop(0, "#ffffff");
      grd.addColorStop(1, "#ffffff");
    }

    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    scene.background = texture;
    textureRef.current = texture;

    return () => {
      texture.dispose();
    };
  }, [gradient, scene]);

  return null;
};

function MagicFrog({ activeTab }) {
  const group = useRef();
  const { scene, animations } = useGLTF("/scene.gltf");
  const { actions } = useAnimation(animations, group);

  useEffect(() => {
    if (!actions) return;
    Object.values(actions).forEach((action) => action.stop());

    switch (activeTab) {
      case "mission":
        actions["book_open"]?.play();
        break;
      case "kids":
        actions["jump"]?.play();
        break;
      case "education":
        actions["spell_cast"]?.play();
        break;
      case "values":
        actions["happy"]?.play();
        break;
    }
  }, [activeTab, actions]);

  useFrame((state) => {
    if (group.current) {
      group.current.position.y = Math.sin(state.clock.getElapsedTime() * 2) * 0.05;
      group.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
    }
  });

  return (
    <group ref={group} position={[0, -0.5, 0]} scale={[0.8, 0.8, 0.8]}>
      <primitive object={scene} />
    </group>
  );
}

const Story = () => {
  const [activeTab, setActiveTab] = useState("mission");
  const [modalOpen, setModalOpen] = useState(false);

  const storyElements = {
    mission: {
      title: "Our Mission",
      content: "To create interactive stories that ignite imagination while teaching core values like kindness, curiosity, and resilience.",
      fullContent: `At BookieDoo, our mission is simple yet powerful: \nTo inspire a lifelong love for reading by making books magical, meaningful, and accessible to every child.\n\nWe believe stories can change the world — especially when they spark curiosity, imagination, and joy in young minds. Our goal is to create a vibrant digital library where every child feels seen, supported, and excited to explore.`,
      icon: <FaBookOpen className="text-3xl text-pastel-purple" />, color: "#a78bfa",
    },
    kids: {
      title: "For Kids",
      content: "Each story is designed with child development experts to be age-appropriate and engaging for 3-10 year olds.",
      fullContent: `BookieDoo is designed with kids first — every page, every button, and every book is crafted for young readers.\n\n📚 Fun to Explore: Interactive visuals and animations.\n🧠 Age-Appropriate: Tailored by reading level and theme.\n🧒🏾 Safe Space: No ads or harmful content.\n🎨 Creative Engagement: Quizzes, prompts & fun activities.`,
      icon: <FaChild className="text-3xl text-pastel-blue" />, color: "#60a5fa",
    },
    education: {
      title: "Educational Value",
      content: "Hidden learning elements in every story - from early math concepts to emotional intelligence.",
      fullContent: `Every story is more than entertainment — it's an opportunity to learn and grow.\n\n✅ Language and Literacy Development\n✅ Vocabulary Building\n✅ Cognitive and Emotional Growth\n✅ Cultural Awareness and Inclusion\n✅ Moral and Ethical Learning\n\nFrom phonics to empathy, we make every page count.`,
      icon: <FaSchool className="text-3xl text-pastel-green" />, color: "#34d399",
    },
    values: {
      title: "Our Values",
      content: "We believe stories should represent all children. Our characters celebrate diversity in all its forms.",
      fullContent: `At the heart of everything we do are the values we teach and live by:\n\nCuriosity – We celebrate questions and wonder.\nKindness – We promote compassion and cooperation.\nImagination – Creativity is our superpower.\nDiversity – Every child deserves to be seen.\nIntegrity – We are honest and committed to doing what's right.`,
      icon: <FaHeart className="text-3xl text-pastel-pink" />, color: "#f472b6",
    },
  };

  const gradients = {
    mission: "linear-gradient(to bottom, #a78bfa 6%, #d8b4fe 100%)",
    kids: "linear-gradient(to bottom, #60a5fa 0%, #93c5fd 100%)",
    education: "linear-gradient(to bottom, #34d399 0%, #6ee7b7 100%)",
    values: "linear-gradient(to bottom, #f472b6 0%, #fbcfe8 100%)",
  };

  const active = storyElements[activeTab];

  return (
    <section className="py-2 bg-black text-gray-400 rounded-3xl overflow-hidden relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 h-96 relative"
          >
            <Canvas
              className="rounded-2xl "
              style={{ borderColor: active.color }}
            >
              <SceneBackground gradient={gradients[activeTab]} />
              <ambientLight intensity={0.7} />
              <pointLight position={[10, 10, 10]} intensity={0.5} />
              <pointLight position={[-10, -10, -10]} intensity={0.3} />
              <Environment preset="dawn" blur={0.5} />
              <PerspectiveCamera makeDefault position={[1, 10, 3]} />
              <MagicFrog activeTab={activeTab} />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2} enablePan={false} />
            </Canvas>
          </motion.div>

          <div className="w-full">
            <div className="flex flex-wrap gap-2 mb-8">
              {Object.keys(storyElements).map((key) => (
                <motion.button
                  key={key}
                  whileHover={{ scale: 1.05, backgroundColor: storyElements[key].color }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(key)}
                  className={`px-4 py-1 rounded-full font-cartoon text-sm md:text-base transition-colors ${
                    activeTab === key ? "text-white" : "bg-pastel-blue bg-opacity-30 text-pastel-blue"
                  }`}
                  style={{ backgroundColor: activeTab === key ? storyElements[key].color : undefined }}
                >
                  {storyElements[key].title}
                </motion.button>
              ))}
            </div>

            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="p-8 rounded-2xl border-2 border-dashed"
              style={{ backgroundColor: `${active.color}20`, borderColor: active.color }}
            >
              <div className="flex items-center gap-4 mb-6">
                {active.icon}
                <h3 className="text-2xl font-cartoon" style={{ color: active.color }}>
                  {active.title}
                </h3>
              </div>
              <p className="text-lg mb-6">{active.content}</p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0px 5px 15px rgba(0,0,0,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="text-white font-cartoon py-3 px-6 rounded-full flex items-center gap-2"
                style={{ backgroundColor: active.color }}
                onClick={() => setModalOpen(true)}
              >
                Read Our Full Story
                <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>→</motion.span>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        className="absolute top-1/4 left-10 w-8 h-8 rounded-full opacity-70"
        style={{ backgroundColor: active.color }}
        animate={{ y: [0, 15, 0], scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 right-20 w-6 h-6 rounded-full opacity-70"
        style={{ backgroundColor: active.color }}
        animate={{ y: [0, -10, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
      />

      <FullStoryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={active.title}
        content={active.fullContent}
        color={active.color}
      />
    </section>
  );
};

useGLTF.preload("/scene.gltf");

export default Story;
