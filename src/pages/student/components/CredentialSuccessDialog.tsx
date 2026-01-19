import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "../../../components/ui/dialog";
import { Button } from "../../../components/ui/button";
import { Copy, Check, Share2, AlertTriangle, Key } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CredentialSuccessDialogProps {
    open: boolean;
    onClose: () => void;
    credentials: {
        email: string;
        password: string;
    } | null;
    studentName: string;
}

export function CredentialSuccessDialog({
    open,
    onClose,
    credentials,
    studentName,
}: CredentialSuccessDialogProps) {
    const [copied, setCopied] = useState(false);

    if (!credentials) return null;

    const handleCopy = () => {
        const text = `Email: ${credentials.email}\nPassword: ${credentials.password}`;
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleShare = async () => {
        const text = `Hello ${studentName},\n\nHere are your login credentials for the Misriya App:\n\nEmail: ${credentials.email}\nPassword: ${credentials.password}\n\nPlease log in and change your password immediately.`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Misriya Login Credentials',
                    text: text,
                });
            } catch (error) {
                console.error('Error sharing:', error);
            }
        } else {
            handleCopy();
        }
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-md bg-white border-0 shadow-2xl rounded-2xl overflow-hidden p-0">
                <div className="bg-gradient-to-r from-[#00843D] to-[#00662F] p-6 text-white text-center">
                    <div className="mx-auto bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                        <Key className="w-6 h-6 text-white" />
                    </div>
                    <DialogTitle className="text-2xl font-bold mb-1 text-white">Credentials Created</DialogTitle>
                    <DialogDescription className="text-green-50">
                        Login details generated for {studentName}
                    </DialogDescription>
                </div>

                <div className="p-6 space-y-6">
                    <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center space-y-4">
                        <div className="space-y-1">
                            <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Email</p>
                            <p className="text-lg font-mono font-medium text-gray-900 select-all">{credentials.email}</p>
                        </div>
                        <div className="w-full h-px bg-gray-200" />
                        <div className="space-y-1">
                            <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Password</p>
                            <p className="text-xl font-mono font-bold text-[#00843D] select-all">{credentials.password}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 bg-amber-50 text-amber-800 p-3 rounded-lg text-sm border border-amber-100">
                        <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600" />
                        <p>Please share these details with the student immediately. For security reasons, the password cannot be viewed again after you close this window.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <Button variant="outline" className="h-12 border-gray-200 hover:bg-gray-50 text-gray-700" onClick={handleCopy}>
                            <AnimatePresence mode="wait">
                                {copied ? (
                                    <motion.div
                                        key="check"
                                        initial={{ scale: 0.5, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0.5, opacity: 0 }}
                                        className="flex items-center gap-2"
                                    >
                                        <Check className="w-4 h-4 text-green-600" />
                                        <span className="text-green-600 font-medium">Copied</span>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="copy"
                                        initial={{ scale: 0.5, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0.5, opacity: 0 }}
                                        className="flex items-center gap-2"
                                    >
                                        <Copy className="w-4 h-4" />
                                        <span>Copy Details</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </Button>
                        <Button className="h-12 bg-[#00843D] hover:bg-[#00662F] text-white" onClick={handleShare}>
                            <Share2 className="w-4 h-4 mr-2" />
                            Share
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
