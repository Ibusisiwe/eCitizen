import { BookOpenCheck, FileBadge, KeyboardMusic, SquareUserRound, TestTubeDiagonal } from "lucide-react"
import { type LucideIcon } from "lucide-react"
import Link from "next/link"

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
  ]

  const ListField = ({
    label,
    sublabel,
    domain,
    glyph: Glyph,
  }: {
    label: string
    sublabel: string
    domain: string
    glyph: LucideIcon
  }) => (
    <Link
      href={domain}
      className="border-muted bg-background block rounded-xl border p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <Glyph className="text-primary/90 h-6 w-6 flex-shrink-0" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="text-sm font-medium">{label}</span>
          <span className="text-muted-foreground bg-background border-muted/20 self-start rounded border py-1 text-sm">
            {sublabel}
          </span>
        </div>
      </div>
    </Link>
  )

  return (
    <div className="flex flex-1 flex-col gap-20 p-4 lg:gap-27">
      <div className="border-muted/30 flex flex-col items-center gap-2 rounded-3xl border p-6">
        <h2 className="text-center font-mono text-sm font-medium sm:text-left sm:text-base md:text-lg lg:text-xl">
          Government of Kenya services simplified
        </h2>
        <h2 className="text-muted-foreground text-center font-mono text-sm font-medium sm:text-left sm:text-base md:text-lg lg:text-xl">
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
  )
}
