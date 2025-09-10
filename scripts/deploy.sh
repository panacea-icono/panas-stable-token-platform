#!/bin/bash

# PANAS Stable Token Platform - Deploy Script
# This script automates the deployment of the entire platform

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="panas-stable-token-platform"
FRONTEND_DIR="frontend"
BACKEND_DIR="backend"
VERCEL_PROJECT_ID="prj_DqVFhzC1EcNS8oj9vB1eDidSnwye"
GITHUB_REPO="panas-token/panas-stable-token-platform"

# Functions
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1"
}

success() {
    echo -e "${GREEN}✅ $1${NC}"
}

warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

error() {
    echo -e "${RED}❌ $1${NC}"
    exit 1
}

# Check if required tools are installed
check_dependencies() {
    log "Checking dependencies..."
    
    if ! command -v node &> /dev/null; then
        error "Node.js is not installed. Please install Node.js 18+"
    fi
    
    if ! command -v npm &> /dev/null; then
        error "npm is not installed. Please install npm 8+"
    fi
    
    if ! command -v vercel &> /dev/null; then
        warning "Vercel CLI is not installed. Installing..."
        npm install -g vercel
    fi
    
    if ! command -v git &> /dev/null; then
        error "Git is not installed. Please install Git"
    fi
    
    success "All dependencies are installed"
}

# Install frontend dependencies
install_frontend_deps() {
    log "Installing frontend dependencies..."
    cd $FRONTEND_DIR
    
    if [ ! -f "package.json" ]; then
        error "package.json not found in frontend directory"
    fi
    
    npm install
    success "Frontend dependencies installed"
    cd ..
}

# Build frontend
build_frontend() {
    log "Building frontend..."
    cd $FRONTEND_DIR
    
    # Set environment variables for build
    export NODE_ENV=production
    export NEXT_PUBLIC_APP_URL=https://panas-stable-token-platform.vercel.app
    
    npm run build
    success "Frontend built successfully"
    cd ..
}

# Deploy to Vercel
deploy_vercel() {
    log "Deploying to Vercel..."
    cd $FRONTEND_DIR
    
    # Check if already logged in to Vercel
    if ! vercel whoami &> /dev/null; then
        warning "Not logged in to Vercel. Please login first:"
        vercel login
    fi
    
    # Deploy to production
    vercel --prod --yes
    
    success "Deployed to Vercel successfully"
    cd ..
}

# Setup GitHub repository
setup_github() {
    log "Setting up GitHub repository..."
    
    # Check if git repository is initialized
    if [ ! -d ".git" ]; then
        log "Initializing git repository..."
        git init
        git add .
        git commit -m "Initial commit: PANAS Stable Token Platform"
    fi
    
    # Check if remote origin exists
    if ! git remote get-url origin &> /dev/null; then
        log "Adding GitHub remote..."
        git remote add origin https://github.com/$GITHUB_REPO.git
    fi
    
    # Push to GitHub
    git add .
    git commit -m "Deploy: $(date +'%Y-%m-%d %H:%M:%S')" || true
    git push -u origin main
    
    success "GitHub repository setup complete"
}

# Setup environment variables
setup_env() {
    log "Setting up environment variables..."
    
    # Create .env.local from example
    if [ ! -f "$FRONTEND_DIR/.env.local" ]; then
        cp "$FRONTEND_DIR/env.example" "$FRONTEND_DIR/.env.local"
        warning "Created .env.local from example. Please update with your values."
    fi
    
    success "Environment variables setup complete"
}

# Run tests
run_tests() {
    log "Running tests..."
    cd $FRONTEND_DIR
    
    # Run type checking
    npm run type-check
    
    # Run linting
    npm run lint
    
    success "All tests passed"
    cd ..
}

# Main deployment function
deploy() {
    log "Starting deployment of PANAS Stable Token Platform..."
    
    # Check dependencies
    check_dependencies
    
    # Setup environment
    setup_env
    
    # Install dependencies
    install_frontend_deps
    
    # Run tests
    run_tests
    
    # Build frontend
    build_frontend
    
    # Deploy to Vercel
    deploy_vercel
    
    # Setup GitHub
    setup_github
    
    success "Deployment completed successfully!"
    
    echo ""
    echo "🎉 PANAS Stable Token Platform is now live!"
    echo "🌐 Frontend: https://panas-stable-token-platform.vercel.app"
    echo "📚 GitHub: https://github.com/$GITHUB_REPO"
    echo ""
    echo "Next steps:"
    echo "1. Update environment variables in Vercel dashboard"
    echo "2. Configure domain in Vercel"
    echo "3. Set up monitoring and analytics"
    echo "4. Deploy backend services"
    echo ""
}

# Help function
show_help() {
    echo "PANAS Stable Token Platform - Deploy Script"
    echo ""
    echo "Usage: $0 [OPTIONS]"
    echo ""
    echo "Options:"
    echo "  deploy     Deploy the entire platform"
    echo "  frontend   Deploy only the frontend"
    echo "  build      Build the frontend only"
    echo "  test       Run tests only"
    echo "  setup      Setup environment and dependencies"
    echo "  help       Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 deploy          # Deploy everything"
    echo "  $0 frontend        # Deploy frontend only"
    echo "  $0 build           # Build frontend only"
    echo "  $0 test            # Run tests only"
    echo ""
}

# Main script logic
case "${1:-deploy}" in
    "deploy")
        deploy
        ;;
    "frontend")
        check_dependencies
        setup_env
        install_frontend_deps
        run_tests
        build_frontend
        deploy_vercel
        ;;
    "build")
        check_dependencies
        install_frontend_deps
        build_frontend
        ;;
    "test")
        check_dependencies
        install_frontend_deps
        run_tests
        ;;
    "setup")
        check_dependencies
        setup_env
        install_frontend_deps
        ;;
    "help"|"-h"|"--help")
        show_help
        ;;
    *)
        error "Unknown option: $1. Use '$0 help' for usage information."
        ;;
esac
