import { skills } from "@/lib/data";

export default function Skills() {
    return (
        <section id="skills" className="max-w-2xl mx-auto py-12 border-t border-zinc-100 scroll-mt-20">
            <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-400 mb-8">Skills</h2>
            <div className="space-y-6">
                {skills.map((group) => (
                    <div key={group.category}>
                        <h3 className="text-xs uppercase tracking-widest text-zinc-400 mb-3">{group.category}</h3>
                        <div className="flex flex-wrap gap-2">
                            {group.items.map((skill) => (
                                <span key={skill} className="text-xs px-2 py-1 border border-zinc-200 text-zinc-500 rounded">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
