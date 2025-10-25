import { useState } from 'react';
import Navigation from './components/Navigation';
import UnifiedLoginModal from './components/auth/UnifiedLoginModal';
import HomePage from './components/pages/HomePage';
import StatusPage from './components/pages/StatusPage';
import AboutPage from './components/pages/AboutPage';
import ContactPage from './components/pages/ContactPage';
import FAQPage from './components/pages/FAQPage';
import WasteReportForm from './components/citizen/WasteReportForm';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminLogin from './components/admin/AdminLogin';
import ReportsMap from './components/admin/ReportsMap';
import WorkersManagement from './components/admin/WorkersManagement';
import Analytics from './components/admin/Analytics';
import AgentLogin from './components/agent/AgentLogin';
import AgentJobs from './components/agent/AgentJobs';
import JobComplete from './components/agent/JobComplete';
import WorkerTasks from './components/worker/WorkerTasks';
import RoutePlanner from './components/worker/RoutePlanner';
import Profile from './components/worker/Profile';
import RewardsOverview from './components/rewards/RewardsOverview';
import Leaderboard from './components/rewards/Leaderboard';
import BadgesAchievements from './components/rewards/BadgesAchievements';
import CommunityImpact from './components/rewards/CommunityImpact';
import RewardsStore from './components/rewards/RewardsStore';
import GamesHub from './components/games/GamesHub';
import WasteMatchGame from './components/games/WasteMatchGame';
import EcoQuizGame from './components/games/EcoQuizGame';
import CleanupChallengeGame from './components/games/CleanupChallengeGame';
import TrashTriviaBattle from './components/games/TrashTriviaBattle';
import RecycleRun from './components/games/RecycleRun';
import SmartCitizenChallenge from './components/games/SmartCitizenChallenge';
import { mockReports } from './data/mockData';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [userRole, setUserRole] = useState<'citizen' | 'admin' | 'worker'>('citizen');
  const [reports, setReports] = useState(mockReports);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAgentAuthenticated, setIsAgentAuthenticated] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [user, setUser] = useState<any>(null);

  const handleViewChange = (view: string) => {
    // Check if user needs to be logged in for certain views
    const protectedViews = ['report', 'my-reports', 'rewards', 'games'];
    if (protectedViews.includes(view) && !user) {
      setShowLoginModal(true);
      return;
    }

    if (view.startsWith('role-')) {
      const role = view.replace('role-', '') as 'citizen' | 'admin' | 'worker';
      setUserRole(role);
      
      // Set appropriate default view for each role
      switch (role) {
        case 'citizen':
          setCurrentView('home');
          break;
        case 'admin':
          setCurrentView('dashboard');
          break;
        case 'worker':
          setCurrentView('tasks');
          break;
      }
    } else {
      setCurrentView(view);
    }
  };

  const handleReportSubmit = (report: any) => {
    setReports(prev => [report, ...prev]);
  };

  const handleAdminLogin = () => {
    setIsAdminAuthenticated(true);
    setUserRole('admin');
    setCurrentView('dashboard');
  };

  const handleAgentLogin = () => {
    setIsAgentAuthenticated(true);
    setCurrentView('agent-jobs');
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    setIsAgentAuthenticated(false);
    setUser(null);
    setUserRole('citizen');
    setCurrentView('home');
  };

  const handleLogin = (userData: any, role: 'citizen' | 'admin' | 'worker') => {
    setUser(userData);
    setUserRole(role);
    setShowLoginModal(false);

    // Set authentication state and view based on role
    if (role === 'admin') {
      setIsAdminAuthenticated(true);
      setCurrentView('dashboard');
    } else if (role === 'worker') {
      setIsAgentAuthenticated(true);
      setCurrentView('tasks');
    } else {
      setCurrentView('home');
    }

    if (userData.provider !== 'demo') {
      console.log('User logged in:', userData);
    }
  };
  const renderContent = () => {
    switch (currentView) {
      // Citizen Views
      case 'home':
        return <HomePage onNavigate={handleViewChange} />;
      case 'status':
        return <StatusPage />;
      case 'about':
        return <AboutPage onNavigate={handleViewChange} />;
      case 'contact':
        return <ContactPage />;
      case 'faq':
        return <FAQPage onNavigate={handleViewChange} />;
      case 'report':
        return user ? (
          <WasteReportForm onReportSubmit={handleReportSubmit} user={user} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to submit reports</p>
          </div>
        );
      case 'my-reports':
        return user ? (
          <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">My Reports</h1>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800">
                Welcome back, <strong>{user.name}</strong>! You have <strong>{user.rewardPoints}</strong> reward points.
              </p>
            </div>
            <div className="space-y-4">
              {reports.slice(0, 3).map((report) => (
                <div key={report.id} className="bg-white rounded-lg shadow-sm border p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{report.location.address}</h3>
                      <p className="text-gray-600 mt-1">{report.description}</p>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-2 ${
                        report.status === 'Pending' ? 'bg-orange-100 text-orange-800' :
                        report.status === 'Assigned' ? 'bg-blue-100 text-blue-800' :
                        report.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {report.status}
                      </span>
                    </div>
                    <img
                      src={report.imageUrl}
                      alt="Report"
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to view your reports</p>
          </div>
        );

      // Rewards Views
      case 'rewards':
        return user ? <RewardsOverview user={user} /> : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to view rewards</p>
          </div>
        );
      case 'leaderboard':
        return user ? <Leaderboard user={user} /> : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to view leaderboard</p>
          </div>
        );
      case 'badges':
        return user ? <BadgesAchievements user={user} /> : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to view badges</p>
          </div>
        );
      case 'community-impact':
        return <CommunityImpact />;
      case 'rewards-store':
        return user ? <RewardsStore user={user} /> : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to access rewards store</p>
          </div>
        );

      // Games Views
      case 'games':
        return user ? (
          <GamesHub onGameSelect={(game) => setCurrentView(game)} user={user} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to play games</p>
          </div>
        );
      case 'waste-match':
      case 'waste-sort-master':
        return user ? (
          <WasteMatchGame onBack={() => setCurrentView('games')} user={user} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to play games</p>
          </div>
        );
      case 'eco-quiz':
      case 'daily-eco-quiz':
        return user ? (
          <EcoQuizGame onBack={() => setCurrentView('games')} user={user} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to play games</p>
          </div>
        );
      case 'cleanup-challenge':
        return user ? (
          <CleanupChallengeGame onBack={() => setCurrentView('games')} user={user} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to play games</p>
          </div>
        );
      case 'trash-trivia-battle':
        return user ? (
          <TrashTriviaBattle onBack={() => setCurrentView('games')} user={user} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to play games</p>
          </div>
        );
      case 'recycle-run':
        return user ? (
          <RecycleRun onBack={() => setCurrentView('games')} user={user} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to play games</p>
          </div>
        );
      case 'smart-citizen-challenge':
        return user ? (
          <SmartCitizenChallenge onBack={() => setCurrentView('games')} user={user} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to play games</p>
          </div>
        );

      // Admin Views
      case 'admin-login':
        return <AdminLogin onLogin={() => handleAdminLogin()} />;
      case 'dashboard':
        return isAdminAuthenticated ? <AdminDashboard onNavigate={handleViewChange} /> : <AdminLogin onLogin={() => handleAdminLogin()} />;
      case 'reports':
        return isAdminAuthenticated ? <ReportsMap reports={reports} onAssignWorker={(reportId, workerId) => {
          setReports(prev => prev.map(r => 
            r.id === reportId 
              ? { ...r, status: 'Assigned' as const, assignedWorker: 'Worker ' + workerId }
              : r
          ));
        }} /> : <AdminLogin onLogin={() => handleAdminLogin()} />;
      case 'workers':
        return isAdminAuthenticated ? <WorkersManagement /> : <AdminLogin onLogin={() => handleAdminLogin()} />;
      case 'analytics':
        return isAdminAuthenticated ? <Analytics /> : <AdminLogin onLogin={() => handleAdminLogin()} />;

      // Agent Views
      case 'agent-login':
        return <AgentLogin onLogin={() => handleAgentLogin()} />;
      case 'agent-jobs':
        return isAgentAuthenticated ? <AgentJobs /> : <AgentLogin onLogin={() => handleAgentLogin()} />;
      case 'agent-complete':
        return isAgentAuthenticated ? <JobComplete /> : <AgentLogin onLogin={() => handleAgentLogin()} />;

      // Worker Views
      case 'tasks':
        return <WorkerTasks onNavigate={handleViewChange} />;
      case 'map':
        return <RoutePlanner onNavigate={handleViewChange} />;
      case 'profile':
        return user ? <Profile user={user} onNavigate={handleViewChange} /> : (
          <div className="text-center py-12">
            <p className="text-gray-600">Please login to view profile</p>
          </div>
        );

      default:
        return <HomePage onNavigate={handleViewChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        currentView={currentView} 
        userRole={userRole} 
        onViewChange={handleViewChange} 
        isAuthenticated={isAdminAuthenticated || isAgentAuthenticated}
        user={user}
        onLogin={() => setShowLoginModal(true)}
        onLogout={handleLogout}
      />
      <main className="py-8">
        {renderContent()}
      </main>
      
      <UnifiedLoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}

export default App;