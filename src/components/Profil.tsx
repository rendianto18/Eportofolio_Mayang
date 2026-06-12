/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  MapPin, 
  BookOpen, 
  GraduationCap, 
  Award,
  ShieldCheck,
  BookMarked,
  Phone,
  Instagram,
  Video
} from 'lucide-react';

interface ProfilProps {
  profileImage?: string;
  onImageUpload?: (base64: string) => void;
  studentInfo?: {
    fullName: string;
    nim: string;
    lptk: string;
    school: string;
    email: string;
    programStudi: string;
  };
}

const getProfileImage = (img: string | undefined | null) => {
  if (!img) return 'https://lh3.googleusercontent.com/d/1UrAh5BWrmNHWryKOCgslM2BejQWgJWnR';
  if (img.includes('drive.google.com/file/d/')) {
    const match = img.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://lh3.googleusercontent.com/d/${match[1]}`;
    }
  }
  return img;
};

export default function Profil({ profileImage = '', onImageUpload, studentInfo: propStudentInfo }: ProfilProps) {
  const [localStudentInfo] = useState(() => {
    try {
      const stored = localStorage.getItem('ppg_student_info');
      return stored ? JSON.parse(stored) : {
        fullName: 'Mayang Arta Mahesi, S.Kom.',
        nim: '95202541N',
        lptk: 'Universitas Kristen Satya Wacana (UKSW)',
        school: 'SMA Negeri 1 Salatiga',
        email: 'mayangarta09@gmail.com',
        programStudi: 'Informatika'
      };
    } catch {
      return {
        fullName: 'Mayang Arta Mahesi, S.Kom.',
        nim: '95202541N',
        lptk: 'Universitas Kristen Satya Wacana (UKSW)',
        school: 'SMA Negeri 1 Salatiga',
        email: 'mayangarta09@gmail.com',
        programStudi: 'Informatika'
      };
    }
  });

  const studentInfo = propStudentInfo || localStudentInfo;

  return (
    <div className="space-y-8 animate-fade-in text-slate-800">
      
      {/* 1. PROFESSIONAL HEADER HERO BANNER */}
      <div className="relative overflow-hidden bg-slate-950 text-white rounded-3xl p-8 md:p-10 shadow-2xl border border-slate-800/80">
        
        {/* Glowing Mesh Orbs */}
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
        
        {/* Sleek Tech Blueprint Grid */}
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 md:gap-10">
          {/* Avatar and Badges */}
          <div className="relative shrink-0 flex flex-col items-center">
            <motion.div 
              whileHover={{ scale: 1.05, rotate: -1.5, y: -4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 350, damping: 14 }}
              className="w-32 h-44 md:w-36 md:h-48 rounded-2xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-amber-400 p-0.5 shadow-2.5xl relative group"
            >
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-3xl blur-md opacity-50 group-hover:opacity-90 transition duration-300" />
              
              <div 
                className="relative w-full h-full bg-slate-900 rounded-xl overflow-hidden shadow-inner flex flex-col items-center justify-end"
              >
                <img 
                  src={getProfileImage(profileImage)} 
                  alt={studentInfo.fullName} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            


            <div className="absolute top-40 -right-2 bg-emerald-500 text-white p-1 rounded-full border-2 border-slate-950 shadow-lg z-20">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>

          {/* Student Info */}
          <div className="space-y-4 text-center lg:text-left flex-1">
            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 backdrop-blur-md text-cyan-300 border border-indigo-550/20 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                Mahasiswa LPTK PPG Prajabatan • Angkatan 2026
              </span>
            </div>
            <div className="space-y-1">
              <h1 className="text-3xl md:text-5xl font-black tracking-tight font-display text-white">
                {studentInfo.fullName.includes(',') ? (
                  <>
                    {studentInfo.fullName.split(',')[0]}, <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-300 bg-clip-text text-transparent">{studentInfo.fullName.split(',')[1]}</span>
                  </>
                ) : (
                  studentInfo.fullName
                )}
              </h1>
              <p className="text-xs md:text-sm text-slate-400 font-bold tracking-wide flex justify-center lg:justify-start items-center gap-1.5">
                <span className="bg-gradient-to-r from-cyan-500 to-indigo-500 w-2.5 h-2.5 rounded-full inline-block shrink-0" />
                Transformasi Pembelajaran Berpikir Komputasional & Desain Aplikasi Kreatif
              </p>
            </div>

            {/* Immersive Glassmorphism Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
              <a 
                href="https://instagram.com/mayangarta"
                target="_blank"
                rel="noreferrer"
                className="bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/10 hover:bg-white/15 hover:border-pink-500/35 transition-all duration-300 flex items-center gap-3 cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400 shrink-0 border border-pink-500/15 group-hover:bg-pink-500/20 transition-all">
                  <Instagram className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-[9px] text-slate-300 block uppercase font-black tracking-wider">Instagram</span>
                  <span className="font-extrabold text-pink-300 text-[11px] group-hover:text-pink-250 transition-colors">@mayangarta</span>
                </div>
              </a>

              <a 
                href="https://tiktok.com/@mayangarta"
                target="_blank"
                rel="noreferrer"
                className="bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/10 hover:bg-white/15 hover:border-indigo-400/35 transition-all duration-300 flex items-center gap-3 cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0 border border-indigo-500/15 group-hover:bg-indigo-500/20 transition-all">
                  <Video className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-[9px] text-slate-300 block uppercase font-black tracking-wider">TikTok</span>
                  <span className="font-extrabold text-indigo-300 text-[11px] group-hover:text-indigo-250 transition-colors">@mayangarta</span>
                </div>
              </a>

              <a 
                href="https://wa.me/6285157654440"
                target="_blank"
                rel="noreferrer"
                className="bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/10 hover:bg-white/15 hover:border-emerald-500/35 transition-all duration-300 flex items-center gap-3 cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0 border border-emerald-500/15 group-hover:bg-emerald-500/20 transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-[9px] text-slate-300 block uppercase font-black tracking-wider">WhatsApp</span>
                  <span className="font-extrabold text-emerald-300 text-[11px] group-hover:text-emerald-250 transition-colors">085157654440</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. DENT DETAILS PROFILE INFO & ACADEMIC CP TARGETS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Card: Info Ringkas Mahasiswa */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/85 shadow-2xs space-y-5">
          <div className="pb-3 border-b border-slate-100 flex items-center gap-2">
            <User className="w-4 h-4 text-indigo-650" />
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-800 font-mono">
              Informasi Akademik
            </h3>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
              <span className="text-slate-400 font-medium">Asal Daerah</span>
              <span className="font-extrabold text-slate-800">Grobogan, Jawa Tengah</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
              <span className="text-slate-400 font-medium">LPTK Penyelenggara</span>
              <span className="font-extrabold text-slate-800 text-right">UKSW Salatiga</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
              <span className="text-slate-400 font-medium font-semibold text-slate-500">Nomor Induk Mahasiswa (NIM)</span>
              <span className="font-bold text-slate-800 font-mono">{studentInfo.nim}</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
              <span className="text-slate-455 font-medium">Sekolah Mitra PPL</span>
              <span className="font-extrabold text-indigo-650 font-black">SMA Negeri 1 Salatiga</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
              <span className="text-slate-400 font-medium">Program Studi</span>
              <span className="font-extrabold text-slate-800">PPG Informatika 2026</span>
            </div>
            <div className="flex justify-between items-center py-1.5">
              <span className="text-slate-400 font-medium">Email Resmi</span>
              <span className="font-extrabold text-slate-800 font-mono text-[11px]">{studentInfo.email}</span>
            </div>
          </div>

          <div className="pt-2">
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50/50 p-4 rounded-xl border border-indigo-100 text-xs">
              <span className="text-[9px] font-black text-indigo-800 uppercase tracking-wider block font-mono mb-1">Motto Mengajar</span>
              <p className="italic text-slate-655 font-semibold leading-relaxed text-justify">
                "Mendidik dengan hati, mentransformasikan nalar kritis lewat logika komputasi untuk masa depan unggul Pancasila."
              </p>
            </div>
          </div>
        </div>

        {/* Right Card: Biografi Ringkas & Visi Misi */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/85 shadow-2xs space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <GraduationCap className="w-4.5 h-4.5 text-indigo-650" />
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-800 font-mono">
                Biografi & Visi Guru
              </h3>
            </div>

            <div className="text-xs text-slate-600 leading-relaxed text-justify space-y-2 font-sans">
              <p>
                Saya adalah mahasiswa PPG Prajabatan Informatika di LPTK <strong>{studentInfo.lptk}</strong> dengan penempatan praktik klinik di <strong>{studentInfo.school}</strong>. Berasal dari Grobogan, daerah yang terkenal dengan fenomena geologi Bledug Kuwu dan Api Abadi Mrapen, saya memperoleh inspirasi tentang keindahan keteraturan logika alam.
              </p>
              <p>
                Melalui program ini, saya berkomitmen penuh mengintegrasikan pendekatan <strong>Berpikir Komputasional (CT)</strong> dalam pengajaran informatika, membiasakan siswa tidak sekadar menggunakan teknologi, melainkan mampu merancang solusi algoritma kreatif untuk menyelesaikan masalah nyata dalam gawai cerdas.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Visi */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-150 text-xs">
              <span className="text-[9px] font-black text-indigo-700 uppercase tracking-widest block font-mono mb-1">Visi Utama</span>
              <p className="font-extrabold text-slate-800 leading-normal text-justify">
                Mencetak generasi yang kreatif, bernalar kritis, dan adaptif melalui pembelajaran CT dan integrasi mobile apps.
              </p>
            </div>

            {/* Misi */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-150 text-xs">
              <span className="text-[9px] font-black text-emerald-700 uppercase tracking-widest block font-mono mb-1">Misi Aksi</span>
              <ul className="list-disc pl-4 text-slate-655 font-semibold space-y-0.5 text-justify">
                <li>Menyusun modul ajar interaktif MIT App Inventor</li>
                <li>Melakukan refleksi pembelajaran sistematis berkelanjutan</li>
              </ul>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
