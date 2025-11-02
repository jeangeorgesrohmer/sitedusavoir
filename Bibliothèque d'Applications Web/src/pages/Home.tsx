/**
 * Page d'accueil - Bibliothèque d'applications web
 * Affiche une collection d'applications web organisées en cartes
 */
import { useState, useEffect } from 'react';
import { Plus, ExternalLink, Trash2, Search, Edit } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Label } from '../components/ui/label';

/**
 * Interface pour une application web
 */
interface WebApp {
  id: string;
  name: string;
  url: string;
  description: string;
  category: string;
  icon: string;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  
  /**
   * Applications par défaut
   */
  const defaultApps: WebApp[] = [
    {
      id: '1',
      name: 'OFDT',
      url: 'https://ofdt.fr',
      description: 'Observatoire français des drogues et toxicomanies',
      category: 'Agressologie',
      icon: '🔬'
    },
    {
      id: '2',
      name: 'INSERM',
      url: 'https://inserm.fr',
      description: 'Recherche médicale sur les comportements violents',
      category: 'Agressologie',
      icon: '🧪'
    },
    {
      id: '3',
      name: 'CNRS - Psychologie',
      url: 'https://cnrs.fr',
      description: 'Recherches en psychologie de l agression',
      category: 'Agressologie',
      icon: '📊'
    },
    {
      id: '4',
      name: 'EHESP',
      url: 'https://ehesp.fr',
      description: 'École des hautes études en santé publique',
      category: 'Prévention',
      icon: '🎓'
    },
    {
      id: '5',
      name: 'Ministère Justice',
      url: 'https://justice.gouv.fr',
      description: 'Statistiques et études sur la délinquance',
      category: 'Agressologie',
      icon: '⚖️'
    },
    {
      id: '6',
      name: 'APA - Aggression',
      url: 'https://www.apa.org/topics/aggression',
      description: 'American Psychological Association - Recherches sur l agression',
      category: 'Recherche Internationale',
      icon: '🇺🇸'
    },
    {
      id: '7',
      name: 'NCBI - Aggression',
      url: 'https://pubmed.ncbi.nlm.nih.gov/?term=aggression',
      description: 'Base de données PubMed sur les études d agression',
      category: 'Recherche Internationale',
      icon: '📚'
    },
    {
      id: '8',
      name: 'ScienceDirect',
      url: 'https://www.sciencedirect.com/topics/neuroscience/aggression',
      description: 'Revues scientifiques sur les neurosciences de l agression',
      category: 'Recherche Internationale',
      icon: '🧠'
    },
    {
      id: '9',
      name: 'Springer - Aggression',
      url: 'https://link.springer.com/search?query=aggression',
      description: 'Publications académiques sur les comportements agressifs',
      category: 'Recherche Internationale',
      icon: '📖'
    },
    {
      id: '10',
      name: 'Wiley Online',
      url: 'https://onlinelibrary.wiley.com/action/doSearch?AllField=aggression',
      description: 'Bibliothèque en ligne de recherches en psychologie',
      category: 'Recherche Internationale',
      icon: '🔍'
    },
    {
      id: '11',
      name: 'SAGE Journals',
      url: 'https://journals.sagepub.com/action/doSearch?AllField=aggression',
      description: 'Revues spécialisées en sciences sociales et comportementales',
      category: 'Recherche Internationale',
      icon: '📊'
    },
    {
      id: '12',
      name: 'Exemple d outil',
      url: 'https://example.com',
      description: 'Outil pratique pour vos interventions',
      category: 'Boîte à outils',
      icon: '🛠️'
    }
  ];

  const [apps, setApps] = useState<WebApp[]>([]);
  const [newApp, setNewApp] = useState({
    name: '',
    url: '',
    description: '',
    category: '',
    icon: '🌐'
  });

  const [editingApp, setEditingApp] = useState<WebApp | null>(null);

  /**
   * Charge les applications depuis le localStorage au chargement de la page
   */
  useEffect(() => {
    const savedApps = localStorage.getItem('webApps');
    if (savedApps) {
      setApps(JSON.parse(savedApps));
    } else {
      setApps(defaultApps);
      localStorage.setItem('webApps', JSON.stringify(defaultApps));
    }
  }, []);

  /**
   * Sauvegarde les applications dans le localStorage à chaque modification
   */
  useEffect(() => {
    localStorage.setItem('webApps', JSON.stringify(apps));
  }, [apps]);

  /**
   * Ajoute une nouvelle application à la bibliothèque
   */
  const addApp = () => {
    if (newApp.name && newApp.url) {
      const app: WebApp = {
        id: Date.now().toString(),
        ...newApp
      };
      setApps([...apps, app]);
      setNewApp({ name: '', url: '', description: '', category: '', icon: '🌐' });
    }
  };

  /**
   * Modifie une application existante
   */
  const updateApp = () => {
    if (editingApp && editingApp.name && editingApp.url) {
      setApps(apps.map(app => app.id === editingApp.id ? editingApp : app));
      setEditingApp(null);
    }
  };

  /**
   * Ouvre le dialogue de modification pour une application
   */
  const startEditApp = (app: WebApp) => {
    setEditingApp({ ...app });
  };

  /**
   * Supprime une application de la bibliothèque
   */
  const removeApp = (id: string) => {
    setApps(apps.filter(app => app.id !== id));
  };

  /**
   * Ouvre une application dans un nouvel onglet
   */
  const openApp = (url: string) => {
    window.open(url, '_blank');
  };

  /**
   * Filtre les applications en fonction de la recherche
   */
  const filteredApps = apps.filter(app => 
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = [...new Set(filteredApps.map(app => app.category))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            📚 Bibliothèque du Savoir
          </h1>
          <h2 className="text-3xl font-bold text-red-600 mb-3">
            CRAVS Alsace
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Votre portail vers la connaissance de la violence et de l agression
          </p>
        </div>

        {/* Barre d'actions */}
        <div className="flex justify-between items-center mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <Input 
              placeholder="Rechercher par sujet, domaine ou mot-clé..." 
              className="w-full bg-white pl-10 pr-4"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Ajouter une application
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-white">
              <DialogHeader>
                <DialogTitle>Ajouter une nouvelle ressource</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Nom de la ressource</Label>
                  <Input
                    id="name"
                    value={newApp.name}
                    onChange={(e) => setNewApp({...newApp, name: e.target.value})}
                    placeholder="Ex: Wikipédia"
                  />
                </div>
                <div>
                  <Label htmlFor="url">URL</Label>
                  <Input
                    id="url"
                    value={newApp.url}
                    onChange={(e) => setNewApp({...newApp, url: e.target.value})}
                    placeholder="https://exemple.com"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newApp.description}
                    onChange={(e) => setNewApp({...newApp, description: e.target.value})}
                    placeholder="Brève description..."
                  />
                </div>
                <div>
                  <Label htmlFor="category">Catégorie</Label>
                  <Input
                    id="category"
                    value={newApp.category}
                    onChange={(e) => setNewApp({...newApp, category: e.target.value})}
                    placeholder="Ex: Productivité"
                  />
                </div>
                <div>
                  <Label htmlFor="icon">Icône (emoji)</Label>
                  <Input
                    id="icon"
                    value={newApp.icon}
                    onChange={(e) => setNewApp({...newApp, icon: e.target.value})}
                    placeholder="🌐"
                    maxLength={2}
                  />
                </div>
                <Button onClick={addApp} className="w-full bg-blue-600 hover:bg-blue-700">
                  Ajouter une ressource
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Dialogue de modification */}
        <Dialog open={!!editingApp} onOpenChange={() => setEditingApp(null)}>
          <DialogContent className="bg-white">
            <DialogHeader>
              <DialogTitle>Modifier la ressource</DialogTitle>
            </DialogHeader>
            {editingApp && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="edit-name">Nom de la ressource</Label>
                  <Input
                    id="edit-name"
                    value={editingApp.name}
                    onChange={(e) => setEditingApp({...editingApp, name: e.target.value})}
                    placeholder="Ex: Wikipédia"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-url">URL</Label>
                  <Input
                    id="edit-url"
                    value={editingApp.url}
                    onChange={(e) => setEditingApp({...editingApp, url: e.target.value})}
                    placeholder="https://exemple.com"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-description">Description</Label>
                  <Input
                    id="edit-description"
                    value={editingApp.description}
                    onChange={(e) => setEditingApp({...editingApp, description: e.target.value})}
                    placeholder="Brève description..."
                  />
                </div>
                <div>
                  <Label htmlFor="edit-category">Catégorie</Label>
                  <Input
                    id="edit-category"
                    value={editingApp.category}
                    onChange={(e) => setEditingApp({...editingApp, category: e.target.value})}
                    placeholder="Ex: Productivité"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-icon">Icône (emoji)</Label>
                  <Input
                    id="edit-icon"
                    value={editingApp.icon}
                    onChange={(e) => setEditingApp({...editingApp, icon: e.target.value})}
                    placeholder="🌐"
                    maxLength={2}
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    onClick={() => setEditingApp(null)} 
                    variant="outline" 
                    className="flex-1 bg-transparent"
                  >
                    Annuler
                  </Button>
                  <Button onClick={updateApp} className="flex-1 bg-green-600 hover:bg-green-700">
                    Sauvegarder
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Bibliothèque d'applications */}
        <div className="space-y-8">
          {categories.map(category => (
            <div key={category}>
              <h2 className="text-2xl font-semibold text-slate-700 mb-4">
                {category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredApps
                  .filter(app => app.category === category)
                  .map(app => (
                    <Card key={app.id} className="bg-white hover:shadow-lg transition-all duration-300 border border-slate-200">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{app.icon}</span>
                            <div>
                              <CardTitle className="text-lg">{app.name}</CardTitle>
                              <CardDescription className="text-slate-500">
                                {app.description}
                              </CardDescription>
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => startEditApp(app)}
                              className="text-slate-400 hover:text-blue-500"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeApp(app.id)}
                              className="text-slate-400 hover:text-red-500"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-500 truncate">
                            {app.url}
                          </span>
                          <Button
                            onClick={() => openApp(app.url)}
                            className="bg-green-600 hover:bg-green-700"
                            size="sm"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Ouvrir
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* Message si aucune ressource ou aucun résultat de recherche */}
        {filteredApps.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-slate-600 mb-2">
              {searchQuery ? 'Aucun résultat trouvé' : 'Votre bibliothèque du savoir est vide'}
            </h3>
            <p className="text-slate-500">
              {searchQuery 
                ? `Aucune ressource ne correspond à "${searchQuery}"`
                : 'Commencez par ajouter vos premières ressources de connaissance'
              }
            </p>
            {searchQuery && (
              <Button 
                variant="outline" 
                className="mt-4 bg-transparent"
                onClick={() => setSearchQuery('')}
              >
                Voir toutes les ressources
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}