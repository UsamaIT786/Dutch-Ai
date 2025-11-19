import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";

export function VoiceProfileSelector() {
  return (
    <motion.div whileHover={{ scale: 1.05 }} className="grid w-full items-center gap-1.5">
      <Label htmlFor="voice-profile">Voice Profile</Label>
      <Select defaultValue="friendly">
        <SelectTrigger id="voice-profile">
          <SelectValue placeholder="Select a profile" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="friendly">Friendly & Casual</SelectItem>
          <SelectItem value="professional">Professional & Business-Friendly</SelectItem>
        </SelectContent>
      </Select>
    </motion.div>
  );
}
