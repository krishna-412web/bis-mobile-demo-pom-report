import { spawn } from 'node:child_process';

const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';

function run (script) {
    return new Promise((resolve, reject) => {
        const command = spawn(npmCommand, ['run', script], { stdio: 'inherit', shell: process.platform === 'win32' });
        command.on('error', reject);
        command.on('close', code => resolve(code ?? 1));
    });
}

const testExitCode = await run('test');
const reportExitCode = await run('report:generate');

process.exitCode = testExitCode || reportExitCode;
