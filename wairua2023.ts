
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Stephen Njuguna Wairua",
  location: "Nairobi, Kenya",
  goals: [
    "Master full-stack software engineering",
    "Learn TypeScript and JavaScript",
    "Develop backend applications",
    "Build practical software solutions"
  ],
  githubUrl: "https://github.com/wairua2023"
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
