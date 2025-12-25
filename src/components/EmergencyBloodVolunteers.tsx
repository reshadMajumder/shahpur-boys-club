import { useState, useMemo } from 'react';
import type { Language } from "@/pages/Index";
import { Button } from "@/components/ui/button";

const componentText = {
  bn: {
    title: "জরুরী রক্তদাতা",
    subtitle: "স্বেচ্ছায় রক্তদাতাদের তালিকা",
    nameHeader: "নাম",
    bloodGroupHeader: "রক্তের গ্রুপ",
    phoneHeader: "ফোন নম্বর",
    sortByName: "নাম অনুযায়ী সাজান",
    selectBloodGroup: "আপনার প্রয়োজনীয় রক্তের গ্রুপ নির্বাচন করুন",
    backButton: "ফিরে যান",
  },
  en: {
    title: "Emergency Blood Volunteers",
    subtitle: "List of voluntary blood donors",
    nameHeader: "Name",
    bloodGroupHeader: "Blood Group",
    phoneHeader: "Phone Number",
    sortByName: "Sort by Name",
    selectBloodGroup: "Select the blood group you need",
    backButton: "Go Back",
  },
};

const volunteers = [
  { name: "Rahim Islam", phone: "01711-xxxxxx", bloodGroup: "A+" },
  { name: "Karim Khan", phone: "01812-xxxxxx", bloodGroup: "B+" },
  { name: "Fatima Begum", phone: "01913-xxxxxx", bloodGroup: "O+" },
  { name: "John Doe", phone: "01614-xxxxxx", bloodGroup: "AB+" },
  { name: "Jane Smith", phone: "01515-xxxxxx", bloodGroup: "A-" },
  { name: "Ahmed Hossain", phone: "01316-xxxxxx", bloodGroup: "B-" },
  { name: "Maria Aktar", phone: "01417-xxxxxx", bloodGroup: "O-" },
  { name: "David Copperfield", phone: "01818-xxxxxx", bloodGroup: "AB-" },
  { name: "Shakib Al Hasan", phone: "01719-xxxxxx", bloodGroup: "O+" },
  { name: "Tamim Iqbal", phone: "01920-xxxxxx", bloodGroup: "A+" },
];

interface EmergencyBloodVolunteersProps {
  language: Language;
}

type SortKey = "name" | "bloodGroup";

export function EmergencyBloodVolunteers({ language }: EmergencyBloodVolunteersProps) {
  const text = componentText[language];
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const bloodGroups = [...new Set(volunteers.map(v => v.bloodGroup))].sort();

  const sortedVolunteers = useMemo(() => {
    if (!selectedBloodGroup) return [];
    
    const filtered = volunteers.filter(v => v.bloodGroup === selectedBloodGroup);

    return [...filtered].sort((a, b) => {
        if (a[sortKey] < b[sortKey]) return sortOrder === 'asc' ? -1 : 1;
        if (a[sortKey] > b[sortKey]) return sortOrder === 'asc' ? 1 : -1;
        return 0;
    });
  }, [selectedBloodGroup, sortKey, sortOrder]);
  
  const handleSort = (key: SortKey) => {
      const order = (key === sortKey && sortOrder === 'asc') ? 'desc' : 'asc';
      setSortKey(key);
      setSortOrder(order);
  };

  return (
    <section id="blood-volunteers" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">{text.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {!selectedBloodGroup ? text.selectBloodGroup : text.subtitle}
          </p>
        </div>

        {!selectedBloodGroup ? (
          <div className="flex flex-wrap justify-center gap-4">
            {bloodGroups.map(group => (
              <Button key={group} onClick={() => setSelectedBloodGroup(group)} size="lg" variant="hero">
                {group}
              </Button>
            ))}
          </div>
        ) : (
          <div>
            <div className="flex justify-center gap-4 mb-8">
                <Button onClick={() => setSelectedBloodGroup(null)}>{text.backButton}</Button>
                <Button onClick={() => handleSort('name')}>{text.sortByName}</Button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full max-w-4xl mx-auto border-2 border-foreground shadow-sharp-lg text-left">
                <thead className="bg-primary text-primary-foreground">
                  <tr>
                    <th className="p-4 font-display text-lg cursor-pointer" onClick={() => handleSort('name')}>{text.nameHeader}</th>
                    <th className="p-4 font-display text-lg">{text.bloodGroupHeader}</th>
                    <th className="p-4 font-display text-lg">{text.phoneHeader}</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedVolunteers.map((volunteer, index) => (
                    <tr key={index} className="border-b-2 border-foreground bg-secondary-foreground/5 hover:bg-secondary-foreground/10">
                      <td className="p-4">{volunteer.name}</td>
                      <td className="p-4 font-bold">{volunteer.bloodGroup}</td>
                      <td className="p-4">{volunteer.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
