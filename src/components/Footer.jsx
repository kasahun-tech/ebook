import { motion } from 'framer-motion';
import NewsletterSignup from './NewsLatter';
const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-[#191622] via-[#3A2F4A] to-[#0c0a0f] text-white py-12 px-6 rounded-t-3xl shadow-inner-lg">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className=" bg-[#d0c9e8;]/70 p-6 "
        >
          <h3 className="text-2xl font-bold mb-4 text-[#FFE66D] font-comic tracking-wide">
            BookieDoo 
          </h3>
          <p className="mb-4 text-[#d0c9e8] font-semibold">
            A magical educational adventure for kids ages 3-10.
          </p>
          <div className="flex gap-5">
            {['🐢', '📚', '🌊', '✨'].map((emoji, i) => (
              <motion.span
                key={i}
                whileHover={{ y: -10, scale: 1.3 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="text-3xl cursor-pointer select-none"
                role="img"
                aria-label="emoji"
              >
                {emoji}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {[
          
          {
            title: "Legal",
            links: ["Privacy Policy", "Terms", "Refund Policy"]
          },
          {
            title: "Contact",
            links: ["hello@timmyturtle.com", "(123) 456-7890", "Support Center"]
          }
        ].map((column, colIndex) => (
          <motion.div
            key={colIndex}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: colIndex * 0.15 }}
            className="bg-[#d0c9e8;]/70 p-3 "
          >
            <h4 className="text-lg font-bold mb-4 text-[#FF6B6B] font-comic tracking-wide">
              {column.title}
            </h4>
            <ul className="space-y-3">
              {column.links.map((link, linkIndex) => (
                <motion.li
                  key={linkIndex}
                  whileHover={{ x: 8, color: '#25CED1', scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 250 }}
                  className="cursor-pointer text-[#d0c9e8] hover:text-[#25CED1] transition font-semibold select-none"
                >
                  {link}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
          <NewsletterSignup/>

        
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="max-w-6xl mx-auto mt-14 pt-6 border-t border-white/25 text-center text-white/70 font-comic select-none"
      >
        <p>© {new Date().getFullYear()} BookieDoo eBook. All rights reserved.</p>
      </motion.div>
    </footer>
  );
};

export default Footer;
