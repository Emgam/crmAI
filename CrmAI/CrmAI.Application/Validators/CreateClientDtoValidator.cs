using CrmAI.Application.DTOs;
using FluentValidation;

namespace CrmAI.Application.Validators;

public class CreateClientDtoValidator : AbstractValidator<CreateClientDto>
{
    public CreateClientDtoValidator()
    {
        RuleFor(x => x.FirstName).NotEmpty().WithMessage("First Name is required.");
        RuleFor(x => x.LastName).NotEmpty().WithMessage("Last Name is required.");
        RuleFor(x => x.Email).NotEmpty().EmailAddress().WithMessage("Valid Email is required.");
        RuleFor(x => x.Company).NotEmpty().WithMessage("Company is required.");
    }
}
