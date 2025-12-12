// src/app/page.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Copy, Mail, Lock, Phone, User, Heart, Menu, ChevronDown } from 'lucide-react';

export default function Home() {
  const [inviteType, setInviteType] = useState('wedding');
  const [maleName, setMaleName] = useState('');
  const [femaleName, setFemaleName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [terms, setTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const slug = maleName && femaleName
    ? `${maleName.toLowerCase().replace(/\s+/g, '-')}-${femaleName.toLowerCase().replace(/\s+/g, '-')}`
    : 'abimanyu-puspita';
  const previewUrl = `wivio.hash.kode.${slug}`;

  const copyLink = async () => {
    await navigator.clipboard.writeText(previewUrl);
    alert('Link berhasil disalin!');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!terms) return alert('Harap setujui syarat & ketentuan terlebih dahulu');

    setIsSubmitting(true);

    try {
      const res = await fetch('http://localhost:8000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
          whatsapp: whatsapp.trim(),
          male_name: maleName.trim(),
          female_name: femaleName.trim() || null,
          type: inviteType,
          terms: true,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert('Error: ' + (data.message || 'Terjadi kesalahan'));
        return;
      }

      alert('Pendaftaran berhasil!\n\nLink undangan kamu:\n' + data.preview_url);

      localStorage.setItem('wivio_token', data.token);
      localStorage.setItem('wivio_user', JSON.stringify(data.user));
      localStorage.setItem('wivio_invitation', JSON.stringify(data.invitation));

      window.location.href = `/dashboard/${data.invitation.slug}`;
    } catch (err) {
      console.error(err);
      alert('Gagal terhubung ke server. Pastikan Laravel jalan di port 8000');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* HEADER */}
      <header className="border-b border-gray-200 px-4 sm:px-6 py-4 sticky top-0 bg-white z-50">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Wivio.id</h1>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8 ml-12">
            <a href="#" className="text-gray-700 hover:text-blue-600">Preset/Desain</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Portofolio</a>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-gray-700 hover:text-blue-600">
                Lainnya <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem><Heart className="w-4 h-4 mr-2 text-pink-500"/> Digital GuestBook</DropdownMenuItem>
                <DropdownMenuItem>Ajukan Pertanyaan</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <div className="hidden md:flex items-center gap-3 ml-auto">
            <Button variant="ghost" className="text-blue-600">Daftar</Button>
            <Button className="bg-blue-600 text-white">Masuk</Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden ml-auto">
              <Button variant="ghost" size="icon"><Menu className="h-6 w-6"/></Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader><SheetTitle className="text-2xl font-bold text-blue-600">Wivio.id</SheetTitle></SheetHeader>
              <div className="mt-8 space-y-6">
                <a href="#" className="block text-lg">Preset/Desain</a>
                <a href="#" className="block text-lg">Portofolio</a>
                <Separator />
                <Button variant="ghost" className="w-full justify-start">Daftar</Button>
                <Button className="w-full">Masuk</Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* FORM */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="order-last lg:order-first">
            <Card className="border-0 shadow-xl">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold text-gray-800">Daftar sekarang:</CardTitle>
                <p className="text-gray-600 mt-2">Buat undangan untuk kamu dan pasanganmu</p>
              </CardHeader>
              <CardContent className="pt-4">
                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* Jenis Undangan */}
                  <div>
                    <Label className="text-base font-medium">Buat undangan</Label>
                    <RadioGroup value={inviteType} onValueChange={setInviteType} className="flex flex-col sm:flex-row gap-6 mt-3">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="wedding" id="wedding" />
                        <Label htmlFor="wedding" className="cursor-pointer">Undangan pernikahan</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="other" id="other" />
                        <Label htmlFor="other" className="cursor-pointer">Undangan lainnya</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Separator />

                  {/* Inputs */}
                  <div className="space-y-4">
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input type="email" placeholder="Alamat email" className="pl-11 h-12" value={email} onChange={e => setEmail(e.target.value)} required />
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input type="password" placeholder="Password" className="pl-11 h-12" value={password} onChange={e => setPassword(e.target.value)} required />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input placeholder="Nomor WhatsApp aktif" className="pl-11 h-12" value={whatsapp} onChange={e => setWhatsapp(e.target.value)} required />
                    </div>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input placeholder="Nama pengantin pria" className="pl-11 h-12" value={maleName} onChange={e => setMaleName(e.target.value)} required />
                    </div>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input placeholder="Nama pengantin wanita" className="pl-11 h-12" value={femaleName} onChange={e => setFemaleName(e.target.value)} required />
                    </div>

                    {/* Preview Link */}
                    {maleName && femaleName && (
                      <div className="p-4 bg-gray-50 border rounded-lg">
                        <p className="text-xs text-gray-600 mb-2">Link undangan kamu:</p>
                        <div className="flex items-center justify-between bg-white px-3 py-2 rounded border">
                          <code className="text-sm font-medium text-blue-600">{previewUrl}</code>
                          <Button type="button" variant="ghost" size="sm" onClick={copyLink}>
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center space-x-2">
                      <Checkbox id="terms" checked={terms} onCheckedChange={(checked) => setTerms(checked === true)} />
                      <Label htmlFor="terms" className="text-sm text-gray-600">
                        Saya menyetujui <a href="#" className="text-blue-600 hover:underline">syarat penggunaan</a>
                      </Label>
                    </div>

                    {/* TOMBOL DAFTAR BIASA */}
                    <Button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg h-14 font-semibold"
                      disabled={isSubmitting || !terms}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-3">
                          <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                          Membuat undangan...
                        </div>
                      ) : (
                        'Daftar Sekarang'
                      )}
                    </Button>

                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-gray-300" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white px-2 text-gray-500">atau</span>
                      </div>
                    </div>

                    {/* TOMBOL DAFTAR DENGAN GOOGLE – INI YANG KAMU TUNGGU! */}
                    <Button type="button" variant="outline" className="w-full h-12 text-base font-medium" disabled={isSubmitting}>
                      <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      Daftar dengan Google
                    </Button>

                    <p className="text-center text-sm text-gray-600 mt-6">
                      Sudah punya akun?{' '}
                      <a href="#" className="text-blue-600 font-medium hover:underline">Login di sini</a>
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* ILUSTRASI KANAN */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="hidden lg:block">
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-12 shadow-2xl text-center">
              <Heart className="w-32 h-32 text-pink-400 mx-auto animate-pulse mb-6" />
              <p className="text-2xl font-bold text-gray-800">Undangan Digital Premium</p>
              <p className="text-gray-600 mt-3">Musik, RSVP, Amplop Digital, Galeri, Countdown — semua dalam 1 link</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}