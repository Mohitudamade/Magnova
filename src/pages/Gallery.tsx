import React from 'react';
import { motion } from 'motion/react';
import { Badge } from '../components/UI';

const GALLERY_IMAGES = [
  "https://lh3.googleusercontent.com/d/1lOBHL9D6oOAzMp91W8qDHVfvVBYYHwe_",
  "https://lh3.googleusercontent.com/d/1jrSBXnPPIAGUgKK_iH9ZD94SiAuuOwD1",
  "https://lh3.googleusercontent.com/d/1d_9e9z0I4DQh3RlXLTW_CXS9yv_nSrga",
  "https://lh3.googleusercontent.com/d/1_Zqv8v2Ls3uspZ8g6WO6kTgu3YuTario",
  "https://lh3.googleusercontent.com/d/1xTjDivfumxhVEqksQk5wIjwLnTfsIW0D",
  "https://lh3.googleusercontent.com/d/15k-bx56LhSH91hVuBTjUU7kGK36JOQdp",
  "https://lh3.googleusercontent.com/d/1v0p3dUS_5FDcLQgbLbeuNbH79DkoGIEi",
  "https://lh3.googleusercontent.com/d/1G5nVIcNWqBXUuSdmjyigNRTu0EBU6GuB",
  "https://lh3.googleusercontent.com/d/1PibRdSWT8ET0kseMLs_VH645So2F60Q2",
  "https://lh3.googleusercontent.com/d/1RVozan7dgIxSn7B47WKOMjnma7XjbGDr",
  "https://lh3.googleusercontent.com/d/1G5YkiHpkKtcW9Z48oSfNVo1g1L4gjf6g",
  "https://lh3.googleusercontent.com/d/11-AYni-GFc5q7Ez1Cw_rqISPw3E6Urqj",
  "https://lh3.googleusercontent.com/d/1ErQvF6GKoFZD8xG5I_MyJD8VOVo6-dN0",
  "https://lh3.googleusercontent.com/d/1Jtt7HAmurXHyk5peFqSA-GzhsDAagej7",
  "https://lh3.googleusercontent.com/d/1SPJVRc2ZmwVtmXOz4Hi_KNUgCkLU1xDf",
  "https://lh3.googleusercontent.com/d/1ViVG2VRdzF8dyjiOVFyAOg9BLSkmlIMK",
  "https://lh3.googleusercontent.com/d/1g6j_SSkoI4syRsX_nI5bUoxIDFxNNClD",
  "https://lh3.googleusercontent.com/d/1L3j5PAV6QQ4qaqTqM88o7XrtNaZK02aN"
];

export const Gallery = () => {
  return (
    <div className="min-h-screen bg-brand-background pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <Badge variant="primary" className="mb-4">Gallery</Badge>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-brand-primary mb-6 tracking-tight">Our Masterpieces</h1>
          <p className="text-zinc-500 text-xl font-light max-w-2xl mx-auto">A showcase of memories we've helped preserve for our community.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {GALLERY_IMAGES.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-[2.5rem] bg-white shadow-soft hover:shadow-premium transition-all duration-500"
            >
              <motion.img
                src={src}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                  <Badge variant="primary" className="bg-white text-brand-primary">Magnova</Badge>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
