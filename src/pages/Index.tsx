import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, CalendarIcon, BookOpen, Heart, Plus, Search } from "lucide-react";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [newMember, setNewMember] = useState({ nom: "", fonction: "", telephone: "" });
  const [members, setMembers] = useState([
    { id: 1, nom: "Jean Folly", fonction: "Pasteur", telephone: "+225 01 23 45 67 89" },
    { id: 2, nom: "Marie Kouadio", fonction: "Diacre", telephone: "+225 07 89 12 34 56" },
    { id: 3, nom: "Pierre Yao", fonction: "Chantre", telephone: "+225 05 67 89 12 34" }
  ]);
  const [events, setEvents] = useState([
    { id: 1, titre: "Culte Dominical", date: "2024-01-15", heure: "10:00", lieu: "Temple Principal" },
    { id: 2, titre: "Réunion de Prière", date: "2024-01-17", heure: "19:00", lieu: "Salle de Réunion" }
  ]);
  const [prayerTopics, setPrayerTopics] = useState([
    { id: 1, sujet: "Santé des membres", priorite: "élevée" },
    { id: 2, sujet: "Projets de l'église", priorite: "moyenne" }
  ]);
  const [documents, setDocuments] = useState([
    { id: 1, titre: "Règlement Intérieur", type: "PDF", date: "2024-01-10" },
    { id: 2, titre: "Programme Annuel", type: "DOC", date: "2024-01-05" }
  ]);

  const addMember = () => {
    if (newMember.nom && newMember.fonction) {
      const newMemberObj = {
        id: members.length + 1,
        ...newMember
      };
      setMembers([...members, newMemberObj]);
      setNewMember({ nom: "", fonction: "", telephone: "" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto p-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">EBM Foi et Vie en Action</h1>
          <p className="text-xl text-gray-600">Jean Folly - Tableau de Bord</p>
        </div>

        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid grid-cols-5 mb-8">
            <TabsTrigger value="dashboard">Tableau de Bord</TabsTrigger>
            <TabsTrigger value="members">Membres</TabsTrigger>
            <TabsTrigger value="events">Événements</TabsTrigger>
            <TabsTrigger value="prayer">Sujets de Prière</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          {/* Tableau de Bord */}
          <TabsContent value="dashboard">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Membres</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{members.length}</div>
                  <p className="text-xs text-muted-foreground">Membres du conseil</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Événements</CardTitle>
                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{events.length}</div>
                  <p className="text-xs text-muted-foreground">Prochains événements</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Sujets de Prière</CardTitle>
                  <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{prayerTopics.length}</div>
                  <p className="text-xs text-muted-foreground">Sujets actifs</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Documents</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{documents.length}</div>
                  <p className="text-xs text-muted-foreground">Documents partagés</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Calendrier des Événements</CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Derniers Sujets de Prière</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {prayerTopics.slice(0, 3).map((topic) => (
                      <div key={topic.id} className="flex items-center justify-between">
                        <span>{topic.sujet}</span>
                        <Badge variant={topic.priorite === "élevée" ? "destructive" : "secondary"}>
                          {topic.priorite}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Membres */}
          <TabsContent value="members">
            <Card>
              <CardHeader>
                <CardTitle>Gestion des Membres du Conseil</CardTitle>
                <CardDescription>Ajouter et gérer les membres du conseil</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <Label htmlFor="nom">Nom</Label>
                    <Input
                      id="nom"
                      value={newMember.nom}
                      onChange={(e) => setNewMember({ ...newMember, nom: e.target.value })}
                      placeholder="Nom complet"
                    />
                  </div>
                  <div>
                    <Label htmlFor="fonction">Fonction</Label>
                    <Select onValueChange={(value) => setNewMember({ ...newMember, fonction: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner une fonction" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Pasteur">Pasteur</SelectItem>
                        <SelectItem value="Diacre">Diacre</SelectItem>
                        <SelectItem value="Chantre">Chantre</SelectItem>
                        <SelectItem value="Secrétaire">Secrétaire</SelectItem>
                        <SelectItem value="Trésorier">Trésorier</SelectItem>
                        <SelectItem value="Ancien">Ancien</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="telephone">Téléphone</Label>
                    <Input
                      id="telephone"
                      value={newMember.telephone}
                      onChange={(e) => setNewMember({ ...newMember, telephone: e.target.value })}
                      placeholder="Numéro de téléphone"
                    />
                  </div>
                </div>
                <Button onClick={addMember} className="mb-6">
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter Membre
                </Button>

                <div className="relative mb-4">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Rechercher un membre..." className="pl-8" />
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom</TableHead>
                      <TableHead>Fonction</TableHead>
                      <TableHead>Téléphone</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {members.map((member) => (
                      <TableRow key={member.id}>
                        <TableCell className="font-medium">{member.nom}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{member.fonction}</Badge>
                        </TableCell>
                        <TableCell>{member.telephone}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Événements */}
          <TabsContent value="events">
            <Card>
              <CardHeader>
                <CardTitle>Gestion des Événements</CardTitle>
                <CardDescription>Planifier et gérer les événements de l'église</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div>
                    <Label htmlFor="titre">Titre</Label>
                    <Input id="titre" placeholder="Titre de l'événement" />
                  </div>
                  <div>
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" type="date" />
                  </div>
                  <div>
                    <Label htmlFor="heure">Heure</Label>
                    <Input id="heure" type="time" />
                  </div>
                  <div>
                    <Label htmlFor="lieu">Lieu</Label>
                    <Input id="lieu" placeholder="Lieu de l'événement" />
                  </div>
                </div>
                <Button className="mb-6">
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter Événement
                </Button>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Titre</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Heure</TableHead>
                      <TableHead>Lieu</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {events.map((event) => (
                      <TableRow key={event.id}>
                        <TableCell className="font-medium">{event.titre}</TableCell>
                        <TableCell>{event.date}</TableCell>
                        <TableCell>{event.heure}</TableCell>
                        <TableCell>{event.lieu}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sujets de Prière */}
          <TabsContent value="prayer">
            <Card>
              <CardHeader>
                <CardTitle>Sujets de Prière</CardTitle>
                <CardDescription>Gérer les sujets de prière de l'église</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <Label htmlFor="sujet">Nouveau sujet de prière</Label>
                  <Textarea id="sujet" placeholder="Entrez le sujet de prière..." className="mb-4" />
                  <div className="flex items-center gap-4 mb-4">
                    <Label>Priorité:</Label>
                    <Select>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Priorité" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="élevée">Élevée</SelectItem>
                        <SelectItem value="moyenne">Moyenne</SelectItem>
                        <SelectItem value="faible">Faible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Ajouter Sujet
                  </Button>
                </div>

                <div className="space-y-4">
                  {prayerTopics.map((topic) => (
                    <div key={topic.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{topic.sujet}</h4>
                        <Badge variant={topic.priorite === "élevée" ? "destructive" : "secondary"}>
                          {topic.priorite}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Ajouté le 12/01/2024</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents */}
          <TabsContent value="documents">
            <Card>
              <CardHeader>
                <CardTitle>Livres et Documents</CardTitle>
                <CardDescription>Gérer les documents de l'église</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <Label htmlFor="titre-doc">Titre du document</Label>
                    <Input id="titre-doc" placeholder="Titre du document" />
                  </div>
                  <div>
                    <Label htmlFor="type-doc">Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Type de document" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PDF">PDF</SelectItem>
                        <SelectItem value="DOC">Document Word</SelectItem>
                        <SelectItem value="XLS">Excel</SelectItem>
                        <SelectItem value="PPT">PowerPoint</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="mb-6">
                  <Label htmlFor="fichier">Fichier</Label>
                  <Input id="fichier" type="file" className="mb-4" />
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Ajouter Document
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Titre</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {documents.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell className="font-medium">{doc.titre}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{doc.type}</Badge>
                        </TableCell>
                        <TableCell>{doc.date}</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm">
                            Télécharger
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;