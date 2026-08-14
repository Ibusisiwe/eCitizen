import Link from "next/link"
import {
  TestTubeDiagonal,
  KeyboardMusic,
  BookOpenCheck,
  FileBadge,
  SquareUserRound,
} from "lucide-react"
import { type LucideIcon } from "lucide-react"

export default function Dashboard() {

    const services = [
      {
        id: "1",
        name: "Passport Application",
        agency: "State Department of Immigration and Citizen Services",
        url: "/dashboard/applications/passport",
        icon: BookOpenCheck,
      },
      {
        id: "2",
        name: "Police Clearance Certificate Application",
        agency: "Department of Criminal Investigations",
        url: "/dashboard/applications/police-clearance",
        icon: FileBadge,
      },
      {
        id: "3",
        name: "Birth Certificate Application",
        agency: "Department of Civil Registration",
        url: "/dashboard/applications/birth-certificate",
        icon: SquareUserRound,
      },
      {
        id: "4",
        name: "Toxicology",
        agency: "Government Chemist",
        url: "/dashboard/applications/toxicology",
        icon: TestTubeDiagonal,
      },
      {
        id: "5",
        name: "Hire of Theatre Equipment",
        agency: "Kenya Cultural Centre",
        url: "/dashboard/applications/theatre",
        icon: KeyboardMusic,
      },
    ];
  

    const ListField = ({ label, sublabel, domain, glyph: Glyph }: { label: string; sublabel: string; domain: string; glyph: LucideIcon }) => (
      <Link 
        href={domain}
        className="block border border-muted rounded-xl bg-background p-6 shadow-sm hover:shadow-md transition-shadow"
      >
        <div className="flex items-center gap-3">
          <Glyph className="flex-shrink-0 w-6 h-6 text-primary/90" />
          <div className="flex flex-col gap-1 flex-1 min-w-0">
            <span className="text-sm font-medium">{label}</span>
            <span className="text-sm text-muted-foreground bg-background border border-muted/20 rounded py-1 self-start">
              {sublabel}
            </span>
          </div>
        </div>
      </Link>
    );

return (
  <div className="flex flex-1 flex-col gap-20 lg:gap-27 p-4">
    <div className="flex flex-col items-center gap-2 border rounded-3xl border-muted/30 p-6">
      <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-medium font-mono text-center sm:text-left">
        Government of Kenya services simplified
      </h2>
      <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-medium font-mono text-center sm:text-left text-muted-foreground">
        All your government records unified
      </h2>
    </div>
    <div className="grid grid-cols-1 gap-4 md:gap-6">
      {services.map((service) => (
        <ListField 
          key={service.id}
          glyph={service.icon}
          label={service.name} 
          sublabel={service.agency} 
          domain={service.url} 
        />
      ))}
    </div>
  </div>
);
}
