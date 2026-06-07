import React from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import Landing from "@/pages/landing";
import Onboarding from "@/pages/onboarding";
import Discover from "@/pages/discover";
import Matches from "@/pages/matches";
import Messages from "@/pages/messages";
import Profile from "@/pages/profile";
import UserProfile from "@/pages/user-profile";
import NotFound from "@/pages/not-found";
import AdminDashboard from "@/pages/admin";
import AdminUsers from "@/pages/admin/users";
import AdminChats from "@/pages/admin/chats";
import AdminSettings from "@/pages/admin/settings";

import Login from "@/pages/login";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/discover" component={Discover} />
      <Route path="/matches" component={Matches} />
      <Route path="/messages/:matchId" component={Messages} />
      <Route path="/profile" component={Profile} />
      <Route path="/profile/:id" component={UserProfile} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/users" component={AdminUsers} />
      <Route path="/admin/chats" component={AdminChats} />
      <Route path="/admin/settings" component={AdminSettings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
      <Router />
    </WouterRouter>
  );
}

export default App;
