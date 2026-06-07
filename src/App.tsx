/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { RDSSDatabase, SyncStatus } from './types';
import { 
  getInitialSyncStatus, 
  saveSyncStatus, 
  getCachedDatabase, 
  saveCachedDatabase, 
  syncWithGoogleSheets, 
  LOCAL_DEFAULT_DATABASE,
  clearDatabaseCache
} from './utils/syncEngine';

import Layout from './components/Layout';
import HomeDashboard from './components/HomeDashboard';
import NetworkExplorer from './components/NetworkExplorer';
import PackageExplorer from './components/PackageExplorer';
import ContractorExplorer from './components/ContractorExplorer';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SyncSettings from './components/SyncSettings';
import DeploymentGuide from './components/DeploymentGuide';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [database, setDatabase] = useState<RDSSDatabase>(LOCAL_DEFAULT_DATABASE);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(getInitialSyncStatus());
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Selected sub-drilldown states that persist cross-tab
  const [selectedFeederId, setSelectedFeederId] = useState<string | null>(null);
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);
  const [selectedContractor, setSelectedContractor] = useState<string | null>(null);

  // Read cache and status on mount
  useEffect(() => {
    const cachedDb = getCachedDatabase();
    setDatabase(cachedDb);
    setSyncStatus(getInitialSyncStatus());
  }, []);

  const handleTriggerSync = async () => {
    if (!syncStatus.appsScriptUrl) {
      setActiveTab('sync');
      setSyncStatus(prev => ({
        ...prev,
        error: 'Please input your deployed Google Apps Script Web App URL first.'
      }));
      return;
    }
    await handleSync(syncStatus.appsScriptUrl);
  };

  const handleSync = async (url: string) => {
    setSyncStatus(prev => {
      const next = { ...prev, isSyncing: true, appsScriptUrl: url };
      saveSyncStatus(next);
      return next;
    });

    const result = await syncWithGoogleSheets(url);

    if (result.success && result.data) {
      const updatedStatus: SyncStatus = {
        isConnected: true,
        appsScriptUrl: url,
        lastSyncedAt: new Date().toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        error: null,
        isSyncing: false,
        dataSource: 'GoogleSheets'
      };
      setSyncStatus(updatedStatus);
      saveSyncStatus(updatedStatus);
      
      setDatabase(result.data);
      saveCachedDatabase(result.data);
    } else {
      const failedStatus: SyncStatus = {
        isConnected: false,
        appsScriptUrl: url,
        lastSyncedAt: syncStatus.lastSyncedAt,
        error: result.error || 'Connection failed.',
        isSyncing: false,
        dataSource: 'LocalData'
      };
      setSyncStatus(failedStatus);
      saveSyncStatus(failedStatus);
    }
  };

  const handleResetToLocal = () => {
    clearDatabaseCache();
    setDatabase(LOCAL_DEFAULT_DATABASE);
    
    const defaultStatus: SyncStatus = {
      isConnected: false,
      appsScriptUrl: '',
      lastSyncedAt: null,
      error: null,
      isSyncing: false,
      dataSource: 'LocalData'
    };
    setSyncStatus(defaultStatus);
    saveSyncStatus(defaultStatus);
    
    // Clear selections
    setSelectedFeederId(null);
    setSelectedPackageId(null);
    setSelectedContractor(null);
    setSearchTerm('');
    setActiveTab('dashboard');
  };

  // Switch selector to direct component renders
  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <HomeDashboard
            database={database}
            syncStatus={syncStatus}
            setActiveTab={setActiveTab}
            triggerSync={handleTriggerSync}
            setSearchTerm={setSearchTerm}
          />
        );
      case 'network':
        return (
          <NetworkExplorer
            database={database}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedFeederId={selectedFeederId}
            setSelectedFeederId={setSelectedFeederId}
            onSelectPackage={(pkgId) => {
              setSelectedPackageId(pkgId);
              setActiveTab('packages');
            }}
            onSelectContractor={(conName) => {
              setSelectedContractor(conName);
              setActiveTab('contractors');
            }}
          />
        );
      case 'packages':
        return (
          <PackageExplorer
            database={database}
            selectedPackageId={selectedPackageId}
            setSelectedPackageId={setSelectedPackageId}
            onSelectFeeder={(feederId) => {
              setSelectedFeederId(feederId);
              setActiveTab('network');
            }}
          />
        );
      case 'contractors':
        return (
          <ContractorExplorer
            database={database}
            selectedContractor={selectedContractor}
            setSelectedContractor={setSelectedContractor}
            onSelectFeeder={(feederId) => {
              setSelectedFeederId(feederId);
              setActiveTab('network');
            }}
          />
        );
      case 'analytics':
        return <AnalyticsDashboard database={database} />;
      case 'sync':
        return (
          <SyncSettings
            syncStatus={syncStatus}
            onUpdateStatus={(newStatus) => {
              setSyncStatus(newStatus);
              saveSyncStatus(newStatus);
            }}
            onSync={handleSync}
            onResetToLocal={handleResetToLocal}
          />
        );
      case 'deployment':
        return <DeploymentGuide />;
      default:
        return (
          <HomeDashboard
            database={database}
            syncStatus={syncStatus}
            setActiveTab={setActiveTab}
            triggerSync={handleTriggerSync}
            setSearchTerm={setSearchTerm}
          />
        );
    }
  };

  return (
    <Layout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      syncStatus={syncStatus}
      triggerSync={handleTriggerSync}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
    >
      {renderActiveView()}
    </Layout>
  );
}
