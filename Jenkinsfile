pipeline {
    agent any

    stages {
        stage('1. Vérification des fichiers') {
            steps {
                sh 'test -f index.html && test -f style.css && test -f game.js'
                echo 'Tous les fichiers du jeu Snake sont valides !'
            }
        }
        stage('2. Déploiement sur Nginx') {
            steps {
                sh 'rm -rf /var/www/html/*'
                sh 'cp index.html style.css game.js /var/www/html/'
                echo 'Jeu déployé avec succès sur le serveur web !'
            }
        }
    }
}
