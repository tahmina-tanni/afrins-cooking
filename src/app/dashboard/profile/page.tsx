'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { updateProfileAction } from '@/actions/auth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { User as UserIcon, Mail, Image as ImageIcon, Upload, Check, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setIsUploading(false);

      if (data.url) {
        setImage(data.url);
      } else {
        setError(data.error || 'Failed to upload image');
      }
    } catch (err) {
      setIsUploading(false);
      setError('Image upload failed');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!name.trim()) {
      setError('Name is required');
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData();
    formData.append('name', name);
    formData.append('image', image);

    const res = await updateProfileAction(formData);
    setIsSubmitting(false);

    if (res.error) {
      setError(res.error);
    } else {
      setMessage('Chef profile updated successfully!');
      router.refresh();
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-xl p-6 sm:p-10 rounded-3xl sm:rounded-4xl border border-slate-200/80 shadow-glass space-y-6 max-w-2xl">
      <div className="border-b border-slate-100 pb-6">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Account &amp; Persona</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5 font-display">
          <UserIcon className="w-6 h-6 text-emerald-700" />
          Chef Profile Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">Manage your public culinary moniker and avatar portrait.</p>
      </div>

      {message && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2.5">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Display Name / Moniker *"
          placeholder="Your full name or chef moniker"
          value={name}
          onChange={(e) => setName(e.target.value)}
          icon={<UserIcon className="w-4 h-4 text-slate-400" />}
          required
        />

        <div className="space-y-2.5">
          <label className="block text-xs font-black uppercase tracking-wider text-slate-600">Chef Portrait / Avatar</label>
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <Input
              placeholder="Avatar image URL (https://...)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              icon={<ImageIcon className="w-4 h-4 text-slate-400" />}
            />
            <label className="shrink-0 flex items-center justify-center px-4 py-2.5 rounded-2xl border border-emerald-300 bg-emerald-50 text-emerald-800 text-xs font-bold cursor-pointer hover:bg-emerald-100 transition shadow-sm">
              <Upload className="w-4 h-4 mr-1.5 text-emerald-700" />
              <span>{isUploading ? 'Uploading...' : 'Upload Image'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFileChange}
                className="hidden"
                disabled={isUploading}
              />
            </label>
          </div>

          {image && (
            <div className="flex items-center space-x-3 pt-2">
              <img src={image} alt="Preview" className="w-14 h-14 rounded-2xl object-cover ring-2 ring-emerald-500/40 shadow-sm" />
              <span className="text-xs text-slate-500 font-medium">Live Portrait Preview</span>
            </div>
          )}
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="rounded-2xl font-bold"
            isLoading={isSubmitting}
            icon={<Check className="w-4 h-4 text-amber-300" />}
          >
            Save Profile Updates
          </Button>
        </div>
      </form>
    </div>
  );
}
