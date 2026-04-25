import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { X, Plus, Save, Upload } from 'lucide-react';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [skills, setSkills] = useState<string[]>(user?.skills || []);
  const [newSkill, setNewSkill] = useState('');
  const [education, setEducation] = useState(user?.education || []);
  const [experience, setExperience] = useState(user?.experience || []);
  const [resumeUrl, setResumeUrl] = useState(user?.resumeUrl || '');

  const addSkill = () => {
    const s = newSkill.trim();
    if (s && !skills.includes(s)) {
      setSkills([...skills, s]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => setSkills(skills.filter(s => s !== skill));

  const handleSave = () => {
    updateUser({ name, skills, education, experience, resumeUrl });
    toast({ title: 'Profile updated', description: 'Your changes have been saved.' });
  };

  const addEducation = () => {
    setEducation([...education, { id: Date.now().toString(), institution: '', degree: '', field: '', startYear: 2020 }]);
  };

  const addExperience = () => {
    setExperience([...experience, { id: Date.now().toString(), company: '', title: '', description: '', startDate: '', current: false }]);
  };

  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold text-foreground">My Profile</h1>

        {/* Basic Info */}
        <Card className="mb-6">
          <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input value={name} onChange={e => setName(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label>Email</Label>
              <Input value={user?.email || ''} disabled className="mt-1" />
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card className="mb-6">
          <CardHeader><CardTitle>Skills</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-3">
              {skills.map(skill => (
                <Badge key={skill} variant="secondary" className="gap-1 pr-1">
                  {skill}
                  <button onClick={() => removeSkill(skill)} className="ml-1 rounded-full hover:bg-muted p-0.5">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={newSkill}
                onChange={e => setNewSkill(e.target.value)}
                placeholder="Add a skill..."
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              />
              <Button variant="outline" onClick={addSkill} size="icon"><Plus className="h-4 w-4" /></Button>
            </div>
          </CardContent>
        </Card>

        {/* Education */}
        <Card className="mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Education</CardTitle>
            <Button variant="outline" size="sm" onClick={addEducation} className="gap-1"><Plus className="h-3 w-3" /> Add</Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {education.length === 0 && <p className="text-sm text-muted-foreground">No education entries yet.</p>}
            {education.map((edu, i) => (
              <div key={edu.id} className="rounded-lg border p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Education #{i + 1}</span>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setEducation(education.filter(e => e.id !== edu.id))}>
                    <X className="h-3 w-3" />
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <Label className="text-xs">Institution</Label>
                    <Input value={edu.institution} onChange={e => { const u = [...education]; u[i] = { ...edu, institution: e.target.value }; setEducation(u); }} className="mt-1" />
                  </div>
                  <div>
                    <Label className="text-xs">Degree</Label>
                    <Input value={edu.degree} onChange={e => { const u = [...education]; u[i] = { ...edu, degree: e.target.value }; setEducation(u); }} className="mt-1" />
                  </div>
                  <div>
                    <Label className="text-xs">Field of Study</Label>
                    <Input value={edu.field} onChange={e => { const u = [...education]; u[i] = { ...edu, field: e.target.value }; setEducation(u); }} className="mt-1" />
                  </div>
                  <div>
                    <Label className="text-xs">Year</Label>
                    <Input type="number" value={edu.startYear} onChange={e => { const u = [...education]; u[i] = { ...edu, startYear: +e.target.value }; setEducation(u); }} className="mt-1" />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Experience */}
        <Card className="mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Experience</CardTitle>
            <Button variant="outline" size="sm" onClick={addExperience} className="gap-1"><Plus className="h-3 w-3" /> Add</Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {experience.length === 0 && <p className="text-sm text-muted-foreground">No experience entries yet.</p>}
            {experience.map((exp, i) => (
              <div key={exp.id} className="rounded-lg border p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Experience #{i + 1}</span>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setExperience(experience.filter(e => e.id !== exp.id))}>
                    <X className="h-3 w-3" />
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <Label className="text-xs">Company</Label>
                    <Input value={exp.company} onChange={e => { const u = [...experience]; u[i] = { ...exp, company: e.target.value }; setExperience(u); }} className="mt-1" />
                  </div>
                  <div>
                    <Label className="text-xs">Title</Label>
                    <Input value={exp.title} onChange={e => { const u = [...experience]; u[i] = { ...exp, title: e.target.value }; setExperience(u); }} className="mt-1" />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Resume */}
        <Card className="mb-6">
          <CardHeader><CardTitle>Resume</CardTitle></CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Input
                type="file"
                accept=".pdf"
                onChange={e => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setResumeUrl(file.name);
                    toast({ title: 'Resume selected', description: 'Click "Save Profile" to save this resume to your profile.' });
                  }
                }}
              />
              <Button variant="outline" className="gap-2 shrink-0" disabled>
                <Upload className="h-4 w-4" /> Upload
              </Button>
            </div>
            {resumeUrl && (
              <p className="mt-2 text-sm text-muted-foreground">Current resume: <span className="text-primary">{resumeUrl}</span></p>
            )}
          </CardContent>
        </Card>

        <Button onClick={handleSave} size="lg" className="w-full gap-2">
          <Save className="h-4 w-4" /> Save Profile
        </Button>
      </div>
    </Layout>
  );
}
