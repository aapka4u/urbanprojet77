/**
 * Atomic SFTP Deployment Script for Hostinger
 * Implements rename-based atomic deployment with rollback capability
 */

import SftpClient from 'ssh2-sftp-client';
import { readdirSync, statSync, readFileSync, existsSync } from 'fs';
import { join, relative } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
function loadEnv() {
  const envPath = join(__dirname, '..', '.env.local');
  if (existsSync(envPath)) {
    const envContent = readFileSync(envPath, 'utf-8');
    envContent.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split('=');
      if (key && !key.startsWith('#')) {
        const value = valueParts.join('=').trim().replace(/^["']|["']$/g, '');
        process.env[key.trim()] = value;
      }
    });
  }
}

loadEnv();

const config = {
  host: process.env.HOSTINGER_SFTP_HOST || 'ftp.urbanprojet77.com',
  username: process.env.HOSTINGER_SFTP_USER,
  password: process.env.HOSTINGER_SFTP_PASSWORD,
  port: parseInt(process.env.HOSTINGER_SFTP_PORT || '21'),
  remotePath: process.env.HOSTINGER_REMOTE_PATH || '/public_html',
};

const BUILD_DIR = join(__dirname, '..', 'out');

/**
 * Pre-deploy checks
 */
function preDeployChecks() {
  console.log('🔍 Pre-deploy checks...\n');

  if (!existsSync(BUILD_DIR)) {
    throw new Error(`Build directory not found: ${BUILD_DIR}\nRun 'npm run build' first.`);
  }

  const files = readdirSync(BUILD_DIR);
  if (files.length === 0) {
    throw new Error(`Build directory is empty: ${BUILD_DIR}`);
  }

  const indexPath = join(BUILD_DIR, 'index.html');
  if (!existsSync(indexPath)) {
    throw new Error(`index.html not found in build directory`);
  }

  if (!config.username || !config.password) {
    throw new Error('SFTP credentials not configured. Check .env.local');
  }

  console.log('   ✅ Build directory exists');
  console.log('   ✅ index.html found');
  console.log('   ✅ SFTP credentials configured\n');
}

/**
 * Upload directory recursively
 */
async function uploadDirectory(sftp, localDir, remoteDir) {
  const items = readdirSync(localDir);

  for (const item of items) {
    const localPath = join(localDir, item);
    const remotePath = `${remoteDir}/${item}`;
    const stat = statSync(localPath);

    if (stat.isDirectory()) {
      console.log(`   📁 Creating directory: ${remotePath}`);
      await sftp.mkdir(remotePath, true);
      await uploadDirectory(sftp, localPath, remotePath);
    } else {
      console.log(`   📄 Uploading: ${remotePath}`);
      await sftp.put(localPath, remotePath);
    }
  }
}

/**
 * Get backup name
 */
function getBackupName() {
  const now = new Date();
  return `public_html_backup_${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}_${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
}

/**
 * Get release name
 */
function getReleaseName() {
  const now = new Date();
  return `_releases/${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
}

/**
 * Cleanup old backups (keep last 3)
 */
async function cleanupOldBackups(sftp) {
  try {
    const files = await sftp.list('/');
    const backups = files
      .filter(f => f.name.startsWith('public_html_backup_'))
      .sort((a, b) => b.modifyTime - a.modifyTime);

    if (backups.length > 3) {
      const toDelete = backups.slice(3);
      for (const backup of toDelete) {
        console.log(`   🗑️  Deleting old backup: ${backup.name}`);
        await sftp.rmdir(`/${backup.name}`, true);
      }
    }
  } catch (error) {
    console.warn('   ⚠️  Could not cleanup old backups:', error.message);
  }
}

/**
 * Deploy to Hostinger
 */
async function deploy() {
  console.log('🚀 Starting deployment to Hostinger...\n');

  preDeployChecks();

  const sftp = new SftpClient();
  const releaseName = getReleaseName();
  const backupName = getBackupName();

  try {
    console.log('📡 Connecting to SFTP server...');
    await sftp.connect({
      host: config.host,
      username: config.username,
      password: config.password,
      port: config.port,
    });
    console.log('   ✅ Connected\n');

    // Create releases directory if it doesn't exist
    try {
      await sftp.mkdir('/_releases', true);
    } catch (e) {
      // Directory might already exist
    }

    // Step 1: Upload to release folder
    console.log(`1. Uploading build to release folder: ${releaseName}`);
    await sftp.mkdir(`/${releaseName}`, true);
    await uploadDirectory(sftp, BUILD_DIR, `/${releaseName}`);
    console.log('   ✅ Upload complete\n');

    // Step 2: Backup current site
    console.log('2. Backing up current site...');
    try {
      const exists = await sftp.exists(config.remotePath);
      if (exists) {
        await sftp.rename(config.remotePath, `/${backupName}`);
        console.log(`   ✅ Backup created: ${backupName}\n`);
      } else {
        console.log('   ℹ️  No existing site to backup\n');
      }
    } catch (error) {
      console.warn(`   ⚠️  Could not backup: ${error.message}\n`);
    }

    // Step 3: Atomic swap
    console.log('3. Performing atomic deployment...');
    await sftp.rename(`/${releaseName}`, config.remotePath);
    console.log('   ✅ Deployment complete!\n');

    // Step 4: Cleanup old backups
    console.log('4. Cleaning up old backups...');
    await cleanupOldBackups(sftp);
    console.log('   ✅ Cleanup complete\n');

    console.log('✅ Deployment successful!');
    console.log(`   🌐 Site should be live at: https://urbanprojet77.com`);
    console.log(`   📦 Backup saved as: ${backupName}`);

  } catch (error) {
    console.error('\n❌ Deployment failed:', error.message);
    console.error('\n💡 To rollback, run: npm run rollback');
    throw error;
  } finally {
    await sftp.end();
  }
}

/**
 * Rollback to previous version
 */
async function rollback() {
  console.log('⏪ Starting rollback...\n');

  const sftp = new SftpClient();

  try {
    await sftp.connect({
      host: config.host,
      username: config.username,
      password: config.password,
      port: config.port,
    });

    // Find latest backup
    const files = await sftp.list('/');
    const backups = files
      .filter(f => f.name.startsWith('public_html_backup_'))
      .sort((a, b) => b.modifyTime - a.modifyTime);

    if (backups.length === 0) {
      throw new Error('No backups found');
    }

    const latestBackup = backups[0].name;
    console.log(`📦 Found backup: ${latestBackup}`);

    // Backup current (broken) site
    const currentBackup = getBackupName() + '_broken';
    try {
      await sftp.rename(config.remotePath, `/${currentBackup}`);
    } catch (e) {
      // Might not exist
    }

    // Restore backup
    await sftp.rename(`/${latestBackup}`, config.remotePath);
    console.log(`✅ Rollback complete! Restored from: ${latestBackup}`);

  } catch (error) {
    console.error('❌ Rollback failed:', error.message);
    throw error;
  } finally {
    await sftp.end();
  }
}

// Main
const args = process.argv.slice(2);
if (args.includes('--rollback')) {
  rollback().catch(() => process.exit(1));
} else {
  deploy().catch(() => process.exit(1));
}

