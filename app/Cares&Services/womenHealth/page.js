import ObgynHero from "@/components/sections/caresSection/womenHealth/obgynHero";
import ObgynCta from "@/components/sections/caresSection/womenHealth/obgynCta";
import ObgynServices from "@/components/sections/caresSection/womenHealth/obgynServices";
import ObgynTeamSection from "@/components/sections/caresSection/womenHealth/obgynTeam";
import AppointmentFooter from "@/components/sections/caresSection/womenHealth/appointmentFooter";

export default function AllNews() {
  return (
    <>
      <ObgynHero />
      <ObgynCta />
      <ObgynServices />
      <ObgynTeamSection />
      <AppointmentFooter />
    </>
  );
}