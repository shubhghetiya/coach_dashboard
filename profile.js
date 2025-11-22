document.addEventListener('DOMContentLoaded', function() {
    const editProfileBtn = document.getElementById('edit-profile-btn');
    const editProfileModal = document.getElementById('editProfileModal');
    const changePhotoBtn = document.getElementById('changePhotoBtn');
    const changePhotoModal = document.getElementById('changePhotoModal');
    const editProfileForm = document.getElementById('editProfileForm');
    const closeBtns = document.querySelectorAll('.close');
    const cancelEditBtn = document.getElementById('cancelEdit');
    const cancelPhotoBtn = document.getElementById('cancelPhoto');
    const savePhotoBtn = document.getElementById('savePhoto');
    const uploadArea = document.getElementById('uploadArea');
    const photoUpload = document.getElementById('photoUpload');
    const photoPreview = document.getElementById('photoPreview');
    const previewImage = document.getElementById('previewImage');
    
    let selectedFile = null;

    // Open edit profile modal
    editProfileBtn.addEventListener('click', function() {
        populateEditForm();
        openModal(editProfileModal);
    });

    // Open change photo modal
    changePhotoBtn.addEventListener('click', function() {
        openModal(changePhotoModal);
    });

    // Close modals when X is clicked
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            closeModal(editProfileModal);
            closeModal(changePhotoModal);
            resetPhotoUpload();
        });
    });

    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === editProfileModal) {
            closeModal(editProfileModal);
        }
        if (event.target === changePhotoModal) {
            closeModal(changePhotoModal);
            resetPhotoUpload();
        }
    });

    // Cancel edit
    cancelEditBtn.addEventListener('click', function() {
        closeModal(editProfileModal);
    });

    // Cancel photo change
    cancelPhotoBtn.addEventListener('click', function() {
        closeModal(changePhotoModal);
        resetPhotoUpload();
    });

    // Handle edit form submission
    editProfileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        saveProfileChanges();
    });

    // Photo upload functionality
    uploadArea.addEventListener('click', function() {
        photoUpload.click();
    });

    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary)';
        uploadArea.style.background = 'var(--light)';
    });

    uploadArea.addEventListener('dragleave', function() {
        uploadArea.style.borderColor = 'var(--border)';
        uploadArea.style.background = 'white';
    });

    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--border)';
        uploadArea.style.background = 'white';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    });

    photoUpload.addEventListener('change', function(e) {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    });

    // Save photo
    savePhotoBtn.addEventListener('click', function() {
        if (selectedFile) {
            updateProfilePhoto(selectedFile);
        }
    });

    // Modal control functions
    function openModal(modal) {
        modal.style.display = 'block';
        document.body.classList.add('modal-open');
        // Prevent background scrolling
        document.body.style.overflow = 'hidden';
    }

    function closeModal(modal) {
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
        // Restore scrolling
        document.body.style.overflow = 'auto';
    }

    function populateEditForm() {
        // Populate form with current data
        document.getElementById('editName').value = document.getElementById('coachName').textContent;
        document.getElementById('editRole').value = document.getElementById('coachRole').textContent;
        document.getElementById('editSchool').value = document.getElementById('coachSchool').textContent;
        document.getElementById('editEmail').value = document.getElementById('coachEmail').textContent;
        document.getElementById('editPhone').value = document.getElementById('coachPhone').textContent;
        document.getElementById('editAddress').value = document.getElementById('coachAddress').textContent;
        document.getElementById('editSpecialization').value = document.getElementById('coachSpecialization').textContent;
        
        // Extract years from experience text
        const experienceText = document.getElementById('coachExperience').textContent;
        const years = experienceText.match(/\d+/);
        document.getElementById('editExperience').value = years ? years[0] : '8';
        
        document.getElementById('editCertifications').value = document.getElementById('coachCertifications').textContent;
        document.getElementById('editTotalPlayers').value = document.getElementById('totalPlayers').textContent;
        document.getElementById('editWinRate').value = document.getElementById('winRate').textContent.replace('%', '');
        document.getElementById('editTrainingSessions').value = document.getElementById('trainingSessions').textContent;
        document.getElementById('editPlayerImprovement').value = document.getElementById('playerImprovement').textContent.replace('+', '').replace('%', '');
    }

    function saveProfileChanges() {
        // Update profile information
        document.getElementById('coachName').textContent = document.getElementById('editName').value;
        document.getElementById('coachRole').textContent = document.getElementById('editRole').value;
        document.getElementById('coachSchool').textContent = document.getElementById('editSchool').value;
        document.getElementById('coachEmail').textContent = document.getElementById('editEmail').value;
        document.getElementById('coachPhone').textContent = document.getElementById('editPhone').value;
        document.getElementById('coachAddress').textContent = document.getElementById('editAddress').value;
        document.getElementById('coachSpecialization').textContent = document.getElementById('editSpecialization').value;
        document.getElementById('coachExperience').textContent = document.getElementById('editExperience').value + ' years';
        document.getElementById('coachCertifications').textContent = document.getElementById('editCertifications').value;
        
        // Update statistics
        document.getElementById('totalPlayers').textContent = document.getElementById('editTotalPlayers').value;
        document.getElementById('winRate').textContent = document.getElementById('editWinRate').value + '%';
        document.getElementById('trainingSessions').textContent = document.getElementById('editTrainingSessions').value;
        
        const improvement = document.getElementById('editPlayerImprovement').value;
        document.getElementById('playerImprovement').textContent = (improvement > 0 ? '+' : '') + improvement + '%';

        // Show success message
        showMessage('Profile updated successfully!', 'success');
        
        // Update welcome message if name changed
        const coachName = document.getElementById('editName').value;
        localStorage.setItem('coachName', coachName);
        updateWelcomeMessages(coachName);
        
        // Close modal
        closeModal(editProfileModal);
    }

    function handleFileSelect(file) {
        if (file && file.type.startsWith('image/')) {
            if (file.size > 5 * 1024 * 1024) {
                showMessage('File size must be less than 5MB', 'error');
                return;
            }
            
            selectedFile = file;
            
            const reader = new FileReader();
            reader.onload = function(e) {
                previewImage.src = e.target.result;
                photoPreview.style.display = 'block';
                savePhotoBtn.disabled = false;
            };
            reader.readAsDataURL(file);
        } else {
            showMessage('Please select a valid image file', 'error');
        }
    }

    function updateProfilePhoto(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // Update all profile images
            const profileImages = document.querySelectorAll('#profileImage, #currentPhoto');
            profileImages.forEach(img => {
                img.src = e.target.result;
            });
            
            showMessage('Profile photo updated successfully!', 'success');
            closeModal(changePhotoModal);
            resetPhotoUpload();
        };
        reader.readAsDataURL(file);
    }

    function resetPhotoUpload() {
        photoUpload.value = '';
        photoPreview.style.display = 'none';
        savePhotoBtn.disabled = true;
        selectedFile = null;
        uploadArea.style.borderColor = 'var(--border)';
        uploadArea.style.background = 'white';
    }

    function updateWelcomeMessages(name) {
        const userInfoElements = document.querySelectorAll('#userWelcome');
        userInfoElements.forEach(el => {
            if (el) el.textContent = `Welcome, ${name}`;
        });
    }

    function showMessage(message, type) {
        const messageEl = document.createElement('div');
        messageEl.className = `message ${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `;
        
        if (type === 'success') {
            messageEl.style.background = 'var(--success)';
        } else {
            messageEl.style.background = 'var(--danger)';
        }
        
        document.body.appendChild(messageEl);
        
        setTimeout(() => {
            messageEl.remove();
        }, 3000);
    }
});