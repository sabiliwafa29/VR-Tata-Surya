/**
 * GLB Model Optimizer Script
 * 
 * This script compresses GLB files using Draco compression for better loading times.
 * 
 * Prerequisites:
 *   npm install -g gltf-pipeline
 * 
 * Usage:
 *   node optimize-models.js
 *   node optimize-models.js --input assets/spaceship.glb --output assets/spaceship-optimized.glb
 * 
 * Options:
 *   --all         Process all GLB files in assets folder
 *   --input       Input file path
 *   --output      Output file path
 *   --draco       Enable Draco compression (default: true)
 *   --quantize    Quantize vertex positions (default: true)
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
    assetsDir: './assets',
    outputDir: './assets/optimized',
    extensions: ['.glb', '.gltf'],

    // Draco compression options
    draco: {
        compressionLevel: 7, // 0-10, higher = more compression
        quantizePositionBits: 14,
        quantizeNormalBits: 10,
        quantizeTexcoordBits: 12,
        quantizeColorBits: 8
    }
};

// Parse command line arguments
function parseArgs() {
    const args = process.argv.slice(2);
    const options = {
        all: false,
        input: null,
        output: null,
        draco: true,
        dryRun: false
    };

    for (let i = 0; i < args.length; i++) {
        switch (args[i]) {
            case '--all':
                options.all = true;
                break;
            case '--input':
                options.input = args[++i];
                break;
            case '--output':
                options.output = args[++i];
                break;
            case '--no-draco':
                options.draco = false;
                break;
            case '--dry-run':
                options.dryRun = true;
                break;
            case '--help':
                showHelp();
                process.exit(0);
        }
    }

    return options;
}

function showHelp() {
    console.log(`
GLB Model Optimizer
===================

Usage:
  node optimize-models.js [options]

Options:
  --all           Process all GLB files in assets folder
  --input <file>  Input file path
  --output <file> Output file path
  --no-draco      Disable Draco compression
  --dry-run       Show what would be done without doing it
  --help          Show this help message

Examples:
  node optimize-models.js --all
  node optimize-models.js --input assets/spaceship.glb
  node optimize-models.js --input assets/spaceship.glb --output assets/spaceship-small.glb
`);
}

function checkDependencies() {
    try {
        execSync('gltf-pipeline --version', { stdio: 'pipe' });
        console.log('✅ gltf-pipeline is installed');
        return true;
    } catch (e) {
        console.log('❌ gltf-pipeline is not installed');
        console.log('');
        console.log('Please install it with:');
        console.log('  npm install -g gltf-pipeline');
        console.log('');
        return false;
    }
}

function getFilesInDirectory(dir, extensions) {
    const files = [];

    if (!fs.existsSync(dir)) {
        console.log(`Directory not found: ${dir}`);
        return files;
    }

    fs.readdirSync(dir).forEach(file => {
        const ext = path.extname(file).toLowerCase();
        if (extensions.includes(ext)) {
            files.push(path.join(dir, file));
        }
    });

    return files;
}

function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function optimizeFile(inputPath, outputPath, options) {
    console.log(`\nProcessing: ${inputPath}`);

    // Get original size
    const originalSize = fs.statSync(inputPath).size;
    console.log(`  Original size: ${formatBytes(originalSize)}`);

    if (options.dryRun) {
        console.log(`  [DRY RUN] Would output to: ${outputPath}`);
        return;
    }

    // Build command
    let cmd = `gltf-pipeline -i "${inputPath}" -o "${outputPath}"`;

    if (options.draco) {
        cmd += ` --draco.compressionLevel ${CONFIG.draco.compressionLevel}`;
        cmd += ` --draco.quantizePositionBits ${CONFIG.draco.quantizePositionBits}`;
        cmd += ` --draco.quantizeNormalBits ${CONFIG.draco.quantizeNormalBits}`;
        cmd += ` --draco.quantizeTexcoordBits ${CONFIG.draco.quantizeTexcoordBits}`;
        cmd += ` --draco.quantizeColorBits ${CONFIG.draco.quantizeColorBits}`;
    }

    try {
        console.log(`  Optimizing...`);
        execSync(cmd, { stdio: 'pipe' });

        // Get new size
        const newSize = fs.statSync(outputPath).size;
        const savings = originalSize - newSize;
        const percentage = ((savings / originalSize) * 100).toFixed(1);

        console.log(`  New size: ${formatBytes(newSize)}`);
        console.log(`  Saved: ${formatBytes(savings)} (${percentage}%)`);
        console.log(`  ✅ Success!`);

        return { originalSize, newSize, savings, percentage };
    } catch (e) {
        console.log(`  ❌ Error: ${e.message}`);
        return null;
    }
}

function main() {
    console.log('=================================');
    console.log('GLB Model Optimizer');
    console.log('=================================');
    console.log('');

    // Check dependencies
    if (!checkDependencies()) {
        process.exit(1);
    }

    const options = parseArgs();

    // Ensure output directory exists
    if (!fs.existsSync(CONFIG.outputDir)) {
        fs.mkdirSync(CONFIG.outputDir, { recursive: true });
        console.log(`Created output directory: ${CONFIG.outputDir}`);
    }

    let filesToProcess = [];

    if (options.all) {
        // Process all files
        filesToProcess = getFilesInDirectory(CONFIG.assetsDir, CONFIG.extensions);
        console.log(`\nFound ${filesToProcess.length} files to process`);
    } else if (options.input) {
        // Process single file
        filesToProcess = [options.input];
    } else {
        // Default: show help
        showHelp();

        // Also show current asset sizes
        console.log('\nCurrent asset sizes:');
        console.log('-------------------');
        const files = getFilesInDirectory(CONFIG.assetsDir, CONFIG.extensions);
        let totalSize = 0;

        files.forEach(file => {
            const size = fs.statSync(file).size;
            totalSize += size;
            console.log(`  ${path.basename(file).padEnd(20)} ${formatBytes(size).padStart(12)}`);
        });

        console.log('  -------------------');
        console.log(`  TOTAL:              ${formatBytes(totalSize).padStart(12)}`);
        console.log('');
        console.log('Run with --all to optimize all files');
        return;
    }

    // Process files
    let totalOriginal = 0;
    let totalNew = 0;
    let successCount = 0;

    filesToProcess.forEach(inputPath => {
        const fileName = path.basename(inputPath);
        const outputPath = options.output || path.join(CONFIG.outputDir, fileName);

        const result = optimizeFile(inputPath, outputPath, options);

        if (result) {
            totalOriginal += result.originalSize;
            totalNew += result.newSize;
            successCount++;
        }
    });

    // Summary
    if (successCount > 0 && !options.dryRun) {
        console.log('\n=================================');
        console.log('SUMMARY');
        console.log('=================================');
        console.log(`Files processed: ${successCount}`);
        console.log(`Total original:  ${formatBytes(totalOriginal)}`);
        console.log(`Total new:       ${formatBytes(totalNew)}`);
        console.log(`Total saved:     ${formatBytes(totalOriginal - totalNew)}`);
        console.log(`Reduction:       ${(((totalOriginal - totalNew) / totalOriginal) * 100).toFixed(1)}%`);
        console.log('');
        console.log(`Optimized files saved to: ${CONFIG.outputDir}`);
    }
}

// Run
main();
