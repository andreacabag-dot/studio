import { Card, CardContent } from "@/components/ui/card";
import { CodeXml, Server, Database, PenTool, LayoutTemplate, MonitorSmartphone } from 'lucide-react';

const skills = [
  { name: 'React & Next.js', icon: <CodeXml className="h-10 w-10 text-accent" /> },
  { name: 'Node.js & Express', icon: <Server className="h-10 w-10 text-accent" /> },
  { name: 'SQL & NoSQL DBs', icon: <Database className="h-10 w-10 text-accent" /> },
  { name: 'UI/UX Design', icon: <PenTool className="h-10 w-10 text-accent" /> },
  { name: 'Figma & Sketch', icon: <LayoutTemplate className="h-10 w-10 text-accent" /> },
  { name: 'Responsive Design', icon: <MonitorSmartphone className="h-10 w-10 text-accent" /> },
];

export function SkillsSection() {
  return (
    <section id="skills" className="w-full py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">My Skills</h2>
          <p className="max-w-[900px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            I have experience with a variety of technologies and tools, from front-end development to back-end services and UI design.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-2 md:grid-cols-3 gap-6 pt-12">
          {skills.map((skill) => (
            <Card key={skill.name} className="flex flex-col items-center justify-center p-6 text-center transition-transform transform hover:scale-105 hover:shadow-xl bg-card">
              <CardContent className="flex flex-col items-center justify-center space-y-4 p-0">
                {skill.icon}
                <p className="text-lg font-semibold text-foreground">{skill.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
