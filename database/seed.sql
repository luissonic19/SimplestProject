USE SimplestProject;
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Users WHERE Email = 'admin@simplest.local')
BEGIN
    INSERT INTO dbo.Users (Name, Email, PasswordHash)
    VALUES (
        'admin',
        'admin@simplest.local',
        '$2a$10$sEQEZdTa/Z6JVFoiNoSuP.q7YXvL4w4i.XP68.aDCwJGTuGJEoU9S'
    );
END
ELSE
BEGIN
    UPDATE dbo.Users
    SET
        Name = 'admin',
        PasswordHash = '$2a$10$sEQEZdTa/Z6JVFoiNoSuP.q7YXvL4w4i.XP68.aDCwJGTuGJEoU9S',
        UpdatedAt = SYSUTCDATETIME()
    WHERE Email = 'admin@simplest.local';
END;
GO
