import { Upload, Loader2 } from "lucide-react";
import { useRef } from "react";
import { Button } from "../../../components/ui/button";
import { Separator } from "../../../components/ui/separator";
import { useAcademySettings, useUploadAcademyLogo } from "../../../hooks/useSettings";

export default function BrandingTab() {
  const { data: settings, isLoading } = useAcademySettings();
  const uploadLogo = useUploadAcademyLogo();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoClick = () => {
    fileInputRef.current?.click();
  };

  const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10MB");
      return;
    }

    // Validate file type
    const validTypes = ["image/jpeg", "image/png", "image/svg+xml"];
    if (!validTypes.includes(file.type)) {
      alert("Only JPG, PNG, and SVG files are allowed");
      return;
    }

    uploadLogo.mutate(file);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="w-8 h-8 animate-spin text-[#00843D]" />
      </div>
    );
  }

  const colorPalette = [
    { label: "Pro - Islamic Green", color: "#00843D" },
    { label: "Accent - Deep Crimson", color: "#7E0B0B" },
    { label: "Accent - Golden Ochre", color: "#C2922E" },
    { label: "Accent - Forest Green", color: "#00662F" },
    { label: "Neutral - Obsidian", color: "#333333" },
    { label: "Ui - Pure White", color: "#FFFFFF" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#333333]">Branding & Theme</h2>

      {/* Logo Section */}
      <div>
        <label className="text-sm font-medium text-[#333333] block mb-2">
          Academy Logo
        </label>
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center shadow-lg border-2 border-gray-200 overflow-hidden">
            {settings?.academy_logo_url ? (
              <img
                src={settings.logo_url}
                alt="Academy Logo"
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#00843D] to-[#00662F] flex items-center justify-center text-white text-2xl font-bold">
                IA
              </div>
            )}
          </div>
          <div>
            <Button
              onClick={handleLogoClick}
              disabled={uploadLogo.isPending}
              variant="outline"
              className="border-gray-200 hover:bg-gray-50 mb-2"
            >
              {uploadLogo.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload New Logo
                </>
              )}
            </Button>
            <p className="text-sm text-[#666666]">
              JPG, PNG or SVG (Max 10MB)
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/svg+xml"
            onChange={handleLogoChange}
            className="hidden"
          />
        </div>
      </div>

      <Separator />

      {/* Color Palette - Read Only */}
      <div>
        <h3 className="text-lg font-semibold text-[#333333] mb-4">
          Color Palette
        </h3>
        <p className="text-sm text-[#666666] mb-4">
          Current theme colors (View Only - Not Editable)
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {colorPalette.map(({ label, color }) => (
            <div key={label} className="space-y-2">
              <div
                className="w-full h-20 rounded-lg border border-gray-200 shadow-sm"
                style={{ backgroundColor: color }}
              />
              <p className="text-sm text-[#333333] font-medium">{label}</p>
              <p className="text-xs text-[#666666] font-mono">{color}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> The color palette is currently view-only. Logo
          changes will be reflected immediately across the dashboard after
          upload.
        </p>
      </div>
    </div>
  );
}