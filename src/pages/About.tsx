import { Film, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="min-h-screen pt-24">
      <div className="container max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Film className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground">
              <span className="text-gradient-gold">TogenHere</span>
            </h1>
          </div>

          <div className="grid gap-6">
            <div className="p-6 rounded-lg bg-card border border-border space-y-2">
              <h3 className="font-display font-semibold text-foreground text-lg">Bio</h3>
              <p className="text-muted-foreground leading-relaxed">
                Men bilan birga rivojlanishning vaqti keldi
              </p>
            </div>

            <div className="p-6 rounded-lg bg-card border border-border space-y-2">
              <h3 className="font-display font-semibold text-foreground text-lg">Nimalar taklif qilamiz</h3>
              <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                <li>Eng yaxshi ma'lumotlar</li>
                <li>Qulay qidiruv va filtrlash tizimi</li>
                <li>Aql bovar qilmas ishlar</li>
                <li>Jahonda bo'lib o'tayotgan voqealar</li>
              </ul>
            </div>
          </div>

          <div className="p-6 rounded-lg bg-card border border-border">
            <h3 className="font-display font-semibold text-foreground text-lg mb-4">Biz bilan bog'laning</h3>
            <div className="space-y-3 text-muted-foreground text-sm">
              <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> togenhereuz@gmail.com</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> +998 71 123 45 67</p>
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Toshkent shahar, O'zbekiston</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
