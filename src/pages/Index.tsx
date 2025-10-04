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
import { Users, CalendarIcon, BookOpen, Heart, Plus, Search, Download } from "lucide-react";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { showSuccess, showError } from "@/utils/toast";

interface Member {
  id: number;
  nom: string;
  fonction: string;
  telephone: string;
}

interface Event {
  id: number;
  titre: string;
  date: string;
  heure: string;
  lieu: string;
}

interface PrayerTopic {
  id: number;
  sujet: string;
  priorite: string;
  date: string;
}

interface Document {
  id: number;
  titre: string;
  type: string;
  date: string;
  fichier?: File;
}

const Index = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [searchTerm, setSearchTerm] = useState("");
  
  // États pour les membres
  const [newMember, setNewMember] = useState({ nom: "", fonction: "", telephone: "" });
  const [members, setMembers] = useState<Member[]>([
    { id: 1, nom: "Jean Folly", fonction: "Pasteur", telephone: "+225 01 23 45 67 89" },
    { id: 2, nom: "Marie Kouadio", fonction: "Diacre", telephone: "+225 07 89 12 34 56" },
    { id: 3, nom: "Pierre Yao", fonction: "Chantre", telephone: "+225 05 67 89 12 34" }
  ]);

  // États pour les événements
  const [newEvent, setNewEvent] = useState({ titre: "", date: "", heure: "", lieu: "" });
  const [events, setEvents] = useState<Event[]>([
    { id: 1, titre: "Culte Dominical", date: "2024-01-15", heure: "10:00", lieu: "Temple Principal" },
    { id: 2, titre: "Réunion de Prière", date: "2024-01-17", heure: "19:00", lieu: "Salle de Réunion" }
  ]);

  // États pour les sujets de prière
  const [newPrayerTopic, setNewPrayerTopic] = useState({ sujet: "", priorite: "moyenne" });
  const [prayerTopics, setPrayerTopics] = useState<PrayerTopic[]>([
    { id: 1, sujet: "Santé des membres", priorite: "élevée", date: "2024-01-12" },
    { id: 2, sujet: "Projets de l'église", priorite: "moyenne", date: "2024-01-10" }
  ]);

  // États pour les documents
  const [newDocument, setNewDocument] = useState({ titre: "", type: "PDF" });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [documents, setDocuments] = useState<Document[]>([
    { id: 1, titre: "Règlement Intérieur", type: "PDF", date: "2024-01-10" },
    { id: 2, titre: "Programme Annuel", type: "DOC", date: "2024-01-05" }
  ]);

  // Fonctions pour les membres
  const addMember = () => {
    if (newMember.nom && newMember.fonction) {
      const newMemberObj: Member = {
        id: members.length + 1,
        ...newMember
      };
      setMembers([...members, newMemberObj]);
      setNewMember({ nom: "", fonction: "", telephone: "" });
      showSuccess("Membre ajouté avec succès !");
    } else {
      showError("Veuillez remplir tous les champs obligatoires");
    }
  };

  const deleteMember = (id: number) => {
    setMembers(members.filter(member => member.id !== id));
    showSuccess("Membre supprimé avec succès !");
  };

  // Fonctions pour les événements
  const addEvent = () => {
    if (newEvent.titre && newEvent.date && newEvent.heure && newEvent.lieu) {
      const newEventObj: Event = {
        id: events.length + 1,
        ...newEvent
      };
      setEvents([...events, newEventObj]);
      setNewEvent({ titre: "", date: "", heure: "", lieu: "" });
      showSuccess("Événement ajouté avec succès !");
    } else {
      showError("Veuillez remplir tous les champs");
    }
  };

  const deleteEvent = (id: number) => {
    setEvents(events.filter(event => event.id !== id));
    showSuccess("Événement supprimé avec succès !");
  };

  // Fonctions pour les sujets de prière
  const addPrayerTopic = () => {
    if (newPrayerTopic.sujet) {
      const newTopic: PrayerTopic = {
        id: prayerTopics.length + 1,
        sujet: newPrayerTopic.sujet,
        priorite: newPrayerTopic.priorite,
        date: new Date().toISOString().split('T')[0]
      };
      setPrayerTopics([...prayerTopics, newTopic]);
      setNewPrayerTopic({ sujet: "", priorite: "moyenne" });
      showSuccess("Sujet de prière ajouté avec succès !");
    } else {
      showError("Veuillez saisir un sujet de prière");
    }
  };

  const deletePrayerTopic = (id: number) => {
    setPrayerTopics(prayerTopics.filter(topic => topic.id !== id));
    showSuccess("Sujet de prière supprimé avec succès !");
  };

  // Fonctions pour les documents
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const addDocument = () => {
    if (newDocument.titre && selectedFile) {
      const newDoc: Document = {
        id: documents.length + 1,
        titre: newDocument.titre,
        type: newDocument.type,
        date: new Date().toISOString().split('T')[0],
        fichier: selectedFile
      };
      setDocuments([...documents, newDoc]);
      setNewDocument({ titre: "", type: "PDF" });
      setSelectedFile(null);
      showSuccess("Document ajouté avec succès !");
    } else {
      showError("Veuillez sélectionner un fichier et saisir un titre");
    }
  };

  const downloadDocument = (doc: Document) => {
    showSuccess(`Téléchargement de "${doc.titre}" démarré`);
    // Simulation de téléchargement
  };

  const deleteDocument = (id: number) => {
    setDocuments(documents.filter(doc => doc.id !== id));
    showSuccess("Document supprimé avec succès !");
  };

  // Filtrage des membres
  const filteredMembers = members.filter(member =>
    member.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.fonction.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Membres</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{members.length}</div>
                  <p className="text-xs text-muted-foreground">Membres du conseil</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Événements</CardTitle>
                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{events.length}</div>
                  <p className="text-xs text-muted-foreground">Prochains événements</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Sujets de Prière</CardTitle>
                  <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{prayerTopics.length}</div>
                  <p className="text-xs text-muted-foreground">Sujets actifs</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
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
                      <div key={topic.id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{topic.sujet}</span>
                          <Badge variant={topic.priorite === "élevée" ? "destructive" : "secondary"}>
                            {topic.priorite}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Ajouté le {topic.date}</p>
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
                    <Label htmlFor="nom">Nom *</Label>
                    <Input
                      id="nom"
                      value={newMember.nom}
                      onChange={(e) => setNewMember({ ...newMember, nom: e.target.value })}
                      placeholder="Nom complet"
                    />
                  </div>
                  <div>
                    <Label htmlFor="fonction">Fonction *</Label>
                    <Select 
                      value={newMember.fonction}
                      onValueChange={(value) => setNewMember({ ...newMember, fonction: value })}
                    >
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
                  <Input 
                    placeholder="Rechercher un membre..." 
                    className="pl-8"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom</TableHead>
                      <TableHead>Fonction</TableHead>
                      <TableHead>Téléphone</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMembers.map((member) => (
                      <TableRow key={member.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{member.nom}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{member.fonction}</Badge>
                        </TableCell>
                        <TableCell>{member.telephone}</TableCell>
                        <TableCell>
                          <Button 
                            variant="destructive" 
                            size="sm"
                            onClick={() => deleteMember(member.id)}
                          >
                            Supprimer
                          </Button>
                        </TableCell>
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
                    <Label htmlFor="titre">Titre *</Label>
                    <Input 
                      id="titre"
                      value={newEvent.titre}
                      onChange={(e) => setNewEvent({ ...newEvent, titre: e.target.value })}
                      placeholder="Titre de l'événement" 
                    />
                  </div>
                  <div>
                    <Label htmlFor="date">Date *</Label>
                    <Input 
                      id="date" 
                      type="date"
                      value={newEvent.date}
                      onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="heure">Heure *</Label>
                    <Input 
                      id="heure" 
                      type="time"
                      value={newEvent.heure}
                      onChange={(e) => setNewEvent({ ...newEvent, heure: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="lieu">Lieu *</Label>
                    <Input 
                      id="lieu"
                      value={newEvent.lieu}
                      onChange={(e) => setNewEvent({ ...newEvent, lieu: e.target.value })}
                      placeholder="Lieu de l'événement" 
                    />
                  </div>
                </div>
                <Button onClick={addEvent} className="mb-6">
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
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {events.map((event) => (
                      <TableRow key={event.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{event.titre}</TableCell>
                        <TableCell>{event.date}</TableCell>
                        <TableCell>{event.heure}</TableCell>
                        <TableCell>{event.lieu}</TableCell>
                        <TableCell>
                          <Button 
                            variant="destructive" 
                            size="sm"
                            onClick={() => deleteEvent(event.id)}
                          >
                            Supprimer
                          </Button>
                        </TableCell>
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
                  <Label htmlFor="sujet">Nouveau sujet de prière *</Label>
                  <Textarea 
                    id="sujet" 
                    placeholder="Entrez le sujet de prière..." 
                    className="mb-4"
                    value={newPrayerTopic.sujet}
                    onChange={(e) => setNewPrayerTopic({ ...newPrayerTopic, sujet: e.target.value })}
                  />
                  <div className="flex items-center gap-4 mb-4">
                    <Label>Priorité:</Label>
                    <Select
                      value={newPrayerTopic.priorite}
                      onValueChange={(value) => setNewPrayerTopic({ ...newPrayerTopic, priorite: value })}
                    >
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
                  <Button onClick={addPrayerTopic}>
                    <Plus className="mr-2 h-4 w-4" />
                    Ajouter Sujet
                  </Button>
                </div>

                <div className="space-y-4">
                  {prayerTopics.map((topic) => (
                    <div key={topic.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{topic.sujet}</h4>
                        <div className="flex items-center gap-2">
                          <Badge variant={topic.priorite === "élevée" ? "destructive" : "secondary"}>
                            {topic.priorite}
                          </Badge>
                          <Button 
                            variant="destructive" 
                            size="sm"
                            onClick={() => deletePrayerTopic(topic.id)}
                          >
                            Supprimer
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">Ajouté le {topic.date}</p>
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
                    <Label htmlFor="titre-doc">Titre du document *</Label>
                    <Input 
                      id="titre-doc" 
                      placeholder="Titre du document"
                      value={newDocument.titre}
                      onChange={(e) => setNewDocument({ ...newDocument, titre: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="type-doc">Type</Label>
                    <Select
                      value={newDocument.type}
                      onValueChange={(value) => setNewDocument({ ...newDocument, type: value })}
                    >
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
                  <Label htmlFor="fichier">Fichier *</Label>
                  <Input 
                    id="fichier" 
                    type="file" 
                    className="mb-4"
                    onChange={handleFileSelect}
                  />
                  {selectedFile && (
                    <p className="text-sm text-green-600 mb-2">
                      Fichier sélectionné: {selectedFile.name}
                    </p>
                  )}
                  <Button onClick={addDocument}>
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
                      <TableRow key={doc.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{doc.titre}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{doc.type}</Badge>
                        </TableCell>
                        <TableCell>{doc.date}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => downloadDocument(doc)}
                            >
                              <Download className="mr-1 h-3 w-3" />
                              Télécharger
                            </Button>
                            <Button 
                              variant="destructive" 
                              size="sm"
                              onClick={() => deleteDocument(doc.id)}
                            >
                              Supprimer
                            </Button>
                          </div>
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